import React from "react";
import { Box, Button } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { Link } from "react-router-dom";
import { Booking, Ticket } from "../../../lib/types/booking";
import { Flight } from "../../../lib/types/flight";
import { Passenger } from "../../../lib/types/passenger";
import { findOption } from "../../../lib/payment";
import { formatDate, formatTime } from "../../../lib/time";

/** step 3: paid booking with e-tickets **/
export default function Confirmation(props: { booking: Booking }) {
  const { booking } = props;
  const option = booking.paymentMethod
    ? findOption(booking.paymentMethod)
    : null;

  return (
    <Box className={"confirmation"}>
      <CheckCircleIcon className={"confirmation-icon"} />
      <Box className={"confirmation-title"}>Your trip is booked!</Box>
      <p className={"checkout-subtitle"}>
        Booking code <strong>{booking.bookingCode}</strong> · paid $
        {booking.bookingTotal}
        {option ? ` with ${option.label}` : ""}
        {booking.contactEmail
          ? ` · details sent to ${booking.contactEmail}`
          : ""}
      </p>

      {booking.tickets.map((ticket: Ticket) => {
        const flight = booking.flightData.find(
          (ele: Flight) => ele._id === ticket.flightId
        );
        if (!flight) return null;
        return (ticket.passengers ?? []).map((passenger: Passenger) => (
          <Box
            key={passenger.ticketNumber ?? passenger.passportNumber}
            className={"e-ticket"}
          >
            <Box className={"e-ticket-main"}>
              <span className={"e-ticket-label"}>Passenger</span>
              <strong>
                {passenger.lastName} {passenger.firstName}
              </strong>
              <Box className={"e-ticket-route"}>
                <Box>
                  <strong>{formatTime(flight.departureAt)}</strong>
                  <span>{flight.flightFrom}</span>
                </Box>
                <span className={"e-ticket-plane"}>✈</span>
                <Box>
                  <strong>{formatTime(flight.arrivalAt)}</strong>
                  <span>{flight.flightTo}</span>
                </Box>
              </Box>
              <span className={"e-ticket-label"}>
                {formatDate(flight.departureAt)} · {flight.flightNumber} ·{" "}
                {flight.flightClass} · {flight.flightBaggage} kg
              </span>
            </Box>
            <Box className={"e-ticket-side"}>
              <span className={"e-ticket-label"}>E-ticket</span>
              <strong>{passenger.ticketNumber ?? "-"}</strong>
              <span className={"e-ticket-label"}>Booking</span>
              <strong>{booking.bookingCode}</strong>
            </Box>
          </Box>
        ));
      })}

      <Box className={"confirmation-actions"}>
        <Link to="/bookings">
          <Button variant="contained" color="secondary">
            My bookings
          </Button>
        </Link>
        <Link to="/flights">
          <Button variant="outlined">Find more flights</Button>
        </Link>
      </Box>
    </Box>
  );
}
