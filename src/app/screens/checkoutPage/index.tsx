import React, { useEffect, useState } from "react";
import { Box, Button, Container, Stack, TextField } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import { Link, Redirect, useHistory } from "react-router-dom";
import Swal from "sweetalert2";
import PassengerForm from "./PassengerForm";
import { CartItem } from "../../../lib/types/search";
import { PassengerInput, emptyPassenger } from "../../../lib/types/passenger";
import { BookingInput } from "../../../lib/types/booking";
import {
  FREE_FEE_AMOUNT,
  imageUrl,
  Messages,
  PAYMENT_MINUTES,
  SERVICE_FEE,
} from "../../../lib/config";
import { formatDate, formatTime } from "../../../lib/time";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobal";
import BookingService from "../../services/BookingService";
import "../../../css/checkout.css";

interface CheckoutPageProps {
  cartItems: CartItem[];
  onDeleteAll: () => void;
}

type PassengerMap = Record<string, PassengerInput[]>;

/** same rules as the backend, so most mistakes are shown before sending **/
const checkPassenger = (passenger: PassengerInput): string | null => {
  const filled = Object.values(passenger).every(
    (value) => String(value).trim() !== ""
  );
  if (!filled) return Messages.error3;
  if (
    !/^[A-Z][A-Z' -]*$/.test(passenger.firstName) ||
    !/^[A-Z][A-Z' -]*$/.test(passenger.lastName)
  )
    return "Write passenger names in Latin letters, like in the passport!";
  if (!/^[A-Z0-9]{6,9}$/.test(passenger.passportNumber))
    return "Passport number must be 6-9 Latin letters or digits!";
  return null;
};

export default function CheckoutPage(props: CheckoutPageProps) {
  const { cartItems, onDeleteAll } = props;
  const { authMember, setBookingBuilder } = useGlobals();
  const history = useHistory();
  const [passengers, setPassengers] = useState<PassengerMap>({});
  const [contactEmail, setContactEmail] = useState<string>("");
  const [contactPhone, setContactPhone] = useState<string>(
    authMember?.memberPhone ?? ""
  );
  const [loading, setLoading] = useState<boolean>(false);

  /** one form for every ticket: keep what was written when the quantity changes **/
  useEffect(() => {
    setPassengers((prev) => {
      const next: PassengerMap = {};
      cartItems.forEach((item: CartItem) => {
        const old = prev[item._id] ?? [];
        next[item._id] = Array.from(
          { length: item.quantity },
          (_, i) => old[i] ?? emptyPassenger()
        );
      });
      return next;
    });
  }, [cartItems]);

  if (!authMember) return <Redirect to="/" />;

  const itemPrice = cartItems.reduce(
    (a: number, c: CartItem) => a + c.quantity * c.price,
    0
  );
  const serviceFee = itemPrice < FREE_FEE_AMOUNT ? SERVICE_FEE : 0;
  const first = cartItems[0];

  /** HANDLERS **/
  const changePassenger = (
    flightId: string,
    index: number,
    passenger: PassengerInput
  ) => {
    setPassengers((prev) => ({
      ...prev,
      [flightId]: prev[flightId].map((ele, i) =>
        i === index ? passenger : ele
      ),
    }));
  };

  /** the same people often fly all flights of the trip **/
  const copyFromFirstHandler = (flightId: string) => {
    setPassengers((prev) => ({
      ...prev,
      [flightId]: prev[first._id].map((ele) => ({ ...ele })),
    }));
  };

  const bookHandler = async () => {
    try {
      if (!contactEmail.trim() || !contactPhone.trim())
        throw new Error(Messages.error3);
      for (const item of cartItems) {
        for (const passenger of passengers[item._id] ?? []) {
          const problem = checkPassenger(passenger);
          if (problem) throw new Error(`${item.name}: ${problem}`);
        }
      }

      const input: BookingInput = {
        contactEmail: contactEmail,
        contactPhone: contactPhone,
        items: cartItems.map((item: CartItem) => ({
          flightId: item._id,
          itemQuantity: item.quantity,
          passengers: passengers[item._id],
        })),
      };

      setLoading(true);
      const booking = new BookingService();
      const result = await booking.createBooking(input);

      onDeleteAll();
      setBookingBuilder(new Date());
      await Swal.fire({
        icon: "success",
        title: `Booking code: ${result.bookingCode}`,
        text: `Please pay within ${PAYMENT_MINUTES} minutes, then the seats are released.`,
      });
      history.push("/bookings");
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0)
    return (
      <div className={"checkout-page"}>
        <Container className={"checkout-empty"}>
          <Box className={"category-title"}>Your basket is empty</Box>
          <Link to="/flights">
            <Button variant="contained" color="secondary">
              Find flights
            </Button>
          </Link>
        </Container>
      </div>
    );

  return (
    <div className={"checkout-page"}>
      <Container>
        <Box className={"checkout-title"}>Passenger details</Box>
        <p className={"checkout-subtitle"}>
          Write the details exactly as in each passenger's passport.
        </p>
        <Stack direction="row" alignItems="flex-start" className={"checkout-frame"}>
          {/* LEFT SIDE */}
          <Stack className={"checkout-left"}>
            {cartItems.map((item: CartItem, number: number) => {
              const canCopy = number > 0 && first.quantity === item.quantity;
              return (
                <Box key={item._id} className={"checkout-flight"}>
                  <Box className={"flight-head"}>
                    <img src={imageUrl(item.image)} alt="" />
                    <Box className={"flight-head-info"}>
                      <strong>{item.name}</strong>
                      <span>
                        {formatDate(item.departureAt)},{" "}
                        {formatTime(item.departureAt)} · {item.quantity}{" "}
                        {item.quantity === 1 ? "passenger" : "passengers"}
                        {item.international
                          ? " · passport valid 6 months after the flight"
                          : ""}
                      </span>
                    </Box>
                    {canCopy && (
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<ContentCopyIcon />}
                        onClick={() => copyFromFirstHandler(item._id)}
                      >
                        Same as flight 1
                      </Button>
                    )}
                  </Box>
                  {(passengers[item._id] ?? []).map((passenger, index) => (
                    <PassengerForm
                      key={index}
                      index={index}
                      passenger={passenger}
                      onChange={(value) =>
                        changePassenger(item._id, index, value)
                      }
                    />
                  ))}
                </Box>
              );
            })}

            <Box className={"checkout-flight"}>
              <Box className={"passenger-title"}>Contact details</Box>
              <p className={"checkout-subtitle contact-subtitle"}>
                We send the booking and tickets here.
              </p>
              <Box className={"passenger-grid"}>
                <TextField
                  label="Email"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                />
                <TextField
                  label="Phone"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                />
              </Box>
            </Box>
          </Stack>

          {/* RIGHT SIDE */}
          <Stack className={"checkout-right"}>
            <Box className={"summary-box"}>
              <Box className={"passenger-title"}>Summary</Box>
              {cartItems.map((item: CartItem) => (
                <Box key={item._id} className={"summary-row"}>
                  <span>{item.name}</span>
                  <span>
                    ${item.price} x {item.quantity}
                  </span>
                </Box>
              ))}
              <Box className={"summary-row"}>
                <span>Service fee</span>
                <span>${serviceFee}</span>
              </Box>
              <Box className={"summary-row summary-total"}>
                <span>Total</span>
                <span>${itemPrice + serviceFee}</span>
              </Box>
              <p className={"checkout-note"}>
                Seats are held for {PAYMENT_MINUTES} minutes. Pay on the
                Bookings page to get your e-tickets.
              </p>
              <Button
                variant="contained"
                color="secondary"
                size="large"
                startIcon={<FlightTakeoffIcon />}
                disabled={loading}
                onClick={bookHandler}
              >
                {loading ? "Booking..." : "Book now"}
              </Button>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
