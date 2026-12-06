import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Container,
  Dialog,
  Stack,
  TextField,
} from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import TimerIcon from "@mui/icons-material/Timer";
import { Link, Redirect, useParams } from "react-router-dom";
import CheckoutSteps from "../../components/checkout/CheckoutSteps";
import CardForm from "./CardForm";
import Confirmation from "./Confirmation";
import { Booking, Ticket } from "../../../lib/types/booking";
import { Flight } from "../../../lib/types/flight";
import { BookingStatus } from "../../../lib/enums/booking.enum";
import { PaymentMethod } from "../../../lib/enums/payment.enum";
import {
  CardInput,
  DEMO_SMS_CODE,
  PAYMENT_OPTIONS,
  checkCard,
  findOption,
} from "../../../lib/payment";
import { imageUrl } from "../../../lib/config";
import { formatDate, formatTime } from "../../../lib/time";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobal";
import useCountdown from "../../hooks/useCountdown";
import BookingService from "../../services/BookingService";
import MemberService from "../../services/MemberService";
import "../../../css/checkout.css";
import "../../../css/payment.css";

const emptyCard = (): CardInput => ({
  number: "",
  expiry: "",
  cvc: "",
  holder: "",
});

export default function PaymentPage() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const { authMember, setAuthMember, setBookingBuilder } = useGlobals();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [notFound, setNotFound] = useState<boolean>(false);
  const [method, setMethod] = useState<PaymentMethod>(PaymentMethod.UZCARD);
  const [card, setCard] = useState<CardInput>(emptyCard());
  const [dialog, setDialog] = useState<"sms" | "app" | null>(null);
  const [dialogKind, setDialogKind] = useState<"sms" | "app">("sms"); // stays while the dialog closes
  const [smsCode, setSmsCode] = useState<string>("");
  const [smsError, setSmsError] = useState<string>("");
  const [paying, setPaying] = useState<boolean>(false);
  const countdown = useCountdown(
    booking?.bookingStatus === BookingStatus.PAUSE
      ? booking.paymentDeadline
      : undefined
  );

  useEffect(() => {
    const service = new BookingService();
    service
      .getBooking(bookingId)
      .then((data) => setBooking(data))
      .catch(() => setNotFound(true));
  }, [bookingId]);

  if (!authMember) return <Redirect to="/" />;
  if (notFound) return <Box className={"no-data"}>Booking is not found!</Box>;
  if (!booking) return <Box className={"no-data"}>Loading booking...</Box>;

  const option = findOption(method);
  const paid =
    booking.bookingStatus === BookingStatus.PROCESS ||
    booking.bookingStatus === BookingStatus.FINISH;
  const timeOver =
    booking.bookingStatus === BookingStatus.PAUSE && countdown.over;
  const passengerCount = booking.tickets.reduce(
    (a, c: Ticket) => a + c.itemQuantity,
    0
  );

  /** HANDLERS **/
  const chooseMethodHandler = (next: PaymentMethod) => {
    setMethod(next);
    setCard(emptyCard()); // another card type
  };

  /** the only request: the card itself never leaves the browser **/
  const sendPayment = async () => {
    try {
      setPaying(true);
      const service = new BookingService();
      const result = await service.payBooking({
        bookingId: booking._id,
        paymentMethod: method,
      });
      setBooking(result);
      setBookingBuilder(new Date());

      const member = new MemberService();
      setAuthMember(await member.getMemberDetail()); // +1 point
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    } finally {
      setPaying(false);
      setDialog(null);
      setSmsCode("");
    }
  };

  const payHandler = () => {
    if (option.kind === "app") {
      setDialogKind("app");
      setDialog("app"); // confirm in the Toss / KakaoPay app
      setTimeout(() => sendPayment(), 1800);
      return;
    }
    const problem = checkCard(option, card);
    if (problem) {
      sweetErrorHandling(problem).then();
      return;
    }
    if (option.kind === "local-card") {
      setDialogKind("sms");
      setDialog("sms"); // Uzcard / Humo send an SMS code
    } else sendPayment();
  };

  const smsHandler = () => {
    if (smsCode !== DEMO_SMS_CODE) {
      setSmsError("SMS code is wrong!"); // shown in the dialog, the dialog stays open
      return;
    }
    sendPayment();
  };

  return (
    <div className={"checkout-page"}>
      <Container>
        <CheckoutSteps active={paid ? 3 : 1} />

        {paid ? (
          <Confirmation booking={booking} />
        ) : booking.bookingStatus === BookingStatus.DELETE || timeOver ? (
          <Box className={"checkout-empty"}>
            <Box className={"category-title"}>This booking is cancelled</Box>
            <p className={"checkout-subtitle"}>
              The payment time is over or the booking was cancelled. The seats
              were released.
            </p>
            <Link to="/flights">
              <Button variant="contained" color="secondary">
                Find flights
              </Button>
            </Link>
          </Box>
        ) : (
          <Stack
            direction="row"
            alignItems="flex-start"
            className={"checkout-frame"}
          >
            {/* LEFT SIDE */}
            <Stack className={"checkout-left"}>
              <Box className={"checkout-flight"}>
                <Box className={"passenger-title"}>Payment method</Box>
                <Box className={"method-grid"}>
                  {PAYMENT_OPTIONS.map((ele) => (
                    <button
                      key={ele.method}
                      className={
                        ele.method === method
                          ? "method-btn active"
                          : "method-btn"
                      }
                      onClick={() => chooseMethodHandler(ele.method)}
                    >
                      <span
                        className={"method-logo"}
                        style={{ background: ele.color, color: ele.textColor }}
                      >
                        {ele.label}
                      </span>
                      <span className={"method-kind"}>
                        {ele.kind === "app"
                          ? "Pay in app"
                          : ele.kind === "local-card"
                          ? "Card + SMS"
                          : "Card"}
                      </span>
                    </button>
                  ))}
                </Box>

                {option.kind === "app" ? (
                  <Box className={"app-pay"}>
                    You will confirm the payment in the{" "}
                    <strong>{option.label}</strong> app.
                    <br />
                    Demo: the app confirms by itself in a moment.
                  </Box>
                ) : (
                  <CardForm option={option} card={card} setCard={setCard} />
                )}
              </Box>
              <Box className={"demo-note"}>
                <LockIcon fontSize="small" />
                Study project: no money is taken and card details are not sent
                anywhere.
              </Box>
            </Stack>

            {/* RIGHT SIDE */}
            <Stack className={"checkout-right"}>
              <Box className={"summary-box"}>
                <Box className={"deadline"}>
                  <TimerIcon fontSize="small" />
                  Pay within <strong>{countdown.text}</strong>
                </Box>
                <Box className={"passenger-title"}>
                  Booking {booking.bookingCode}
                </Box>
                {booking.tickets.map((ticket: Ticket) => {
                  const flight = booking.flightData.find(
                    (ele: Flight) => ele._id === ticket.flightId
                  );
                  if (!flight) return null;
                  return (
                    <Box key={ticket._id} className={"summary-flight"}>
                      <img src={imageUrl(flight.flightImages[0])} alt="" />
                      <Box>
                        <strong>
                          {flight.flightFrom} → {flight.flightTo}
                        </strong>
                        <span>
                          {formatDate(flight.departureAt)},{" "}
                          {formatTime(flight.departureAt)}
                        </span>
                      </Box>
                    </Box>
                  );
                })}
                <Box className={"summary-row"}>
                  <span>Passengers</span>
                  <span>{passengerCount}</span>
                </Box>
                <Box className={"summary-row"}>
                  <span>Tickets</span>
                  <span>${booking.bookingTotal - booking.bookingFee}</span>
                </Box>
                <Box className={"summary-row"}>
                  <span>Service fee</span>
                  <span>${booking.bookingFee}</span>
                </Box>
                <Box className={"summary-row summary-total"}>
                  <span>Total</span>
                  <span>${booking.bookingTotal}</span>
                </Box>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  startIcon={<LockIcon />}
                  disabled={paying}
                  onClick={payHandler}
                >
                  {paying ? "Paying..." : `Pay $${booking.bookingTotal}`}
                </Button>
              </Box>
            </Stack>
          </Stack>
        )}
      </Container>

      {/* SMS code (Uzcard, Humo) and app confirmation (Toss, KakaoPay) */}
      <Dialog open={dialog !== null} onClose={() => !paying && setDialog(null)}>
        <Box className={"pay-dialog"}>
          {dialogKind === "sms" ? (
            <>
              <Box className={"passenger-title"}>SMS code</Box>
              <p className={"checkout-subtitle"}>
                We sent a code to the phone of the card. Demo code:{" "}
                <strong>{DEMO_SMS_CODE}</strong>
              </p>
              <TextField
                label="Code"
                value={smsCode}
                autoFocus
                inputProps={{ inputMode: "numeric" }}
                error={Boolean(smsError)}
                helperText={smsError}
                onChange={(e) => {
                  setSmsError("");
                  setSmsCode(e.target.value.replace(/\D/g, "").slice(0, 6));
                }}
                onKeyDown={(e) => e.key === "Enter" && smsHandler()}
              />
              <Button
                variant="contained"
                color="secondary"
                disabled={paying}
                onClick={smsHandler}
              >
                {paying ? "Paying..." : "Confirm"}
              </Button>
            </>
          ) : (
            <>
              <CircularProgress color="secondary" />
              <Box className={"passenger-title"}>
                Waiting for {option.label}...
              </Box>
              <p className={"checkout-subtitle"}>
                Confirm the payment in the app.
              </p>
            </>
          )}
        </Box>
      </Dialog>
    </div>
  );
}
