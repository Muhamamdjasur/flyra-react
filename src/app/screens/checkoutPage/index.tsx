import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  IconButton,
  Stack,
  TextField,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import { Link, Redirect, useHistory, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import PassengerForm from "./PassengerForm";
import { Flight } from "../../../lib/types/flight";
import { FlightCollection } from "../../../lib/enums/flight.enum";
import { PassengerInput, emptyPassenger } from "../../../lib/types/passenger";
import { BookingInput } from "../../../lib/types/booking";
import {
  FREE_FEE_AMOUNT,
  imageUrl,
  MAX_TICKETS,
  Messages,
  PAYMENT_MINUTES,
  SERVICE_FEE,
} from "../../../lib/config";
import {
  formatDate,
  formatDuration,
  formatTime,
  isDeparted,
} from "../../../lib/time";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobal";
import BookingService from "../../services/BookingService";
import FlightService from "../../services/FlightService";
import "../../../css/checkout.css";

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

export default function CheckoutPage() {
  const { flightId } = useParams<{ flightId: string }>();
  const { authMember, setBookingBuilder } = useGlobals();
  const history = useHistory();
  const [flight, setFlight] = useState<Flight | null>(null);
  const [notFound, setNotFound] = useState<boolean>(false);
  const [passengers, setPassengers] = useState<PassengerInput[]>([
    emptyPassenger(),
  ]);
  const [contactEmail, setContactEmail] = useState<string>("");
  const [contactPhone, setContactPhone] = useState<string>(
    authMember?.memberPhone ?? ""
  );
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const service = new FlightService();
    service
      .getFlight(flightId)
      .then((data) => setFlight(data))
      .catch(() => setNotFound(true));
  }, [flightId]);

  if (!authMember) return <Redirect to="/" />;

  if (notFound)
    return (
      <div className={"checkout-page"}>
        <Container className={"checkout-empty"}>
          <Box className={"category-title"}>This flight is not available</Box>
          <Link to="/flights">
            <Button variant="contained" color="secondary">
              Find flights
            </Button>
          </Link>
        </Container>
      </div>
    );

  if (!flight) return <Box className={"no-data"}>Loading flight...</Box>;

  const maxPassengers = Math.min(MAX_TICKETS, flight.flightLeftSeats);
  const bookable = maxPassengers > 0 && !isDeparted(flight.departureAt);
  const ticketsPrice = flight.flightPrice * passengers.length;
  const serviceFee = ticketsPrice < FREE_FEE_AMOUNT ? SERVICE_FEE : 0;
  const international =
    flight.flightCollection === FlightCollection.INTERNATIONAL;

  /** HANDLERS **/
  const passengerCountHandler = (count: number) => {
    if (count < 1 || count > maxPassengers) return;
    // keep what was written, add or remove forms at the end
    setPassengers((prev) =>
      Array.from({ length: count }, (_, i) => prev[i] ?? emptyPassenger())
    );
  };

  const changePassenger = (index: number, passenger: PassengerInput) => {
    setPassengers((prev) =>
      prev.map((ele, i) => (i === index ? passenger : ele))
    );
  };

  const bookHandler = async () => {
    try {
      if (!contactEmail.trim() || !contactPhone.trim())
        throw new Error(Messages.error3);
      passengers.forEach((passenger, index) => {
        const problem = checkPassenger(passenger);
        if (problem) throw new Error(`Passenger ${index + 1}: ${problem}`);
      });

      const input: BookingInput = {
        contactEmail: contactEmail,
        contactPhone: contactPhone,
        items: [
          {
            flightId: flight._id,
            itemQuantity: passengers.length,
            passengers: passengers,
          },
        ],
      };

      setLoading(true);
      const booking = new BookingService();
      const result = await booking.createBooking(input);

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

  return (
    <div className={"checkout-page"}>
      <Container>
        <Box className={"checkout-title"}>Passenger details</Box>
        <p className={"checkout-subtitle"}>
          Write the details exactly as in each passenger's passport.
        </p>
        <Stack
          direction="row"
          alignItems="flex-start"
          className={"checkout-frame"}
        >
          {/* LEFT SIDE */}
          <Stack className={"checkout-left"}>
            <Box className={"checkout-flight"}>
              <Box className={"flight-head"}>
                <img src={imageUrl(flight.flightImages[0])} alt="" />
                <Box className={"flight-head-info"}>
                  <strong>
                    {flight.flightNumber} {flight.flightFrom} →{" "}
                    {flight.flightTo}
                  </strong>
                  <span>
                    {formatDate(flight.departureAt)},{" "}
                    {formatTime(flight.departureAt)} –{" "}
                    {formatTime(flight.arrivalAt)} (
                    {formatDuration(flight.departureAt, flight.arrivalAt)}) ·{" "}
                    {flight.flightClass}
                    {international
                      ? " · passport valid 6 months after the flight"
                      : ""}
                  </span>
                </Box>
                <Box className={"passenger-count"}>
                  <span>Passengers</span>
                  <IconButton
                    size="small"
                    aria-label="less passengers"
                    disabled={passengers.length <= 1}
                    onClick={() => passengerCountHandler(passengers.length - 1)}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <strong>{passengers.length}</strong>
                  <IconButton
                    size="small"
                    aria-label="more passengers"
                    disabled={passengers.length >= maxPassengers}
                    onClick={() => passengerCountHandler(passengers.length + 1)}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
              {passengers.map((passenger, index) => (
                <PassengerForm
                  key={index}
                  index={index}
                  passenger={passenger}
                  onChange={(value) => changePassenger(index, value)}
                />
              ))}
            </Box>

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
              <Box className={"summary-row"}>
                <span>
                  {flight.flightFrom} → {flight.flightTo}
                </span>
                <span>
                  ${flight.flightPrice} x {passengers.length}
                </span>
              </Box>
              <Box className={"summary-row"}>
                <span>Baggage</span>
                <span>{flight.flightBaggage} kg</span>
              </Box>
              <Box className={"summary-row"}>
                <span>Service fee</span>
                <span>${serviceFee}</span>
              </Box>
              <Box className={"summary-row summary-total"}>
                <span>Total</span>
                <span>${ticketsPrice + serviceFee}</span>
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
                disabled={loading || !bookable}
                onClick={bookHandler}
              >
                {!bookable
                  ? "Not available"
                  : loading
                  ? "Booking..."
                  : "Book now"}
              </Button>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
