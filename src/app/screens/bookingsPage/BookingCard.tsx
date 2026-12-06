import React from "react";
import { Box } from "@mui/material";
import { Booking, Ticket } from "../../../lib/types/booking";
import { Passenger } from "../../../lib/types/passenger";
import { BookingStatus } from "../../../lib/enums/booking.enum";
import { Link } from "react-router-dom";
import useCountdown from "../../hooks/useCountdown";
import { findOption } from "../../../lib/payment";
import { Flight } from "../../../lib/types/flight";
import { imageUrl } from "../../../lib/config";
import { formatDate, formatTime } from "../../../lib/time";

interface BookingCardProps {
  booking: Booking;
  children?: React.ReactNode; // buttons
}

export default function BookingCard(props: BookingCardProps) {
  const { booking, children } = props;

  const unpaid =
    booking.bookingStatus === BookingStatus.PAUSE && booking.paymentDeadline;
  const countdown = useCountdown(unpaid ? booking.paymentDeadline : undefined);
  const paid =
    booking.bookingStatus === BookingStatus.PROCESS ||
    booking.bookingStatus === BookingStatus.FINISH;

  return (
    <Box className="order-main-box">
      <Box className="booking-head">
        <span>
          Booking code <strong>{booking.bookingCode ?? "-"}</strong>
        </span>
        {paid && (
          <span className="paid-info">
            Paid
            {booking.paymentMethod
              ? ` with ${findOption(booking.paymentMethod).label}`
              : ""}{" "}
            · <Link to={`/payment/${booking._id}`}>e-tickets</Link>
          </span>
        )}
        {unpaid && (
          <span className="pay-deadline">
            {countdown.over
              ? "Payment time is over"
              : `Pay within ${countdown.text}`}
          </span>
        )}
      </Box>
      <Box className="order-box-scroll">
        {booking.tickets?.map((ticket: Ticket) => {
          const flight = booking.flightData.find(
            (ele: Flight) => ele._id === ticket.flightId
          );
          if (!flight) return null;
          const imagePath = imageUrl(flight.flightImages[0]);
          return (
            <React.Fragment key={ticket._id}>
              <Box className="orders-name-price">
                <img src={imagePath} className="order-dish-img" alt="" />
                <Box className="title-dish">
                  <strong>
                    {flight.flightFrom} → {flight.flightTo}
                  </strong>
                  <span>
                    {flight.flightNumber} · {formatDate(flight.departureAt)},{" "}
                    {formatTime(flight.departureAt)}
                  </span>
                </Box>
                <Box className="price-box">
                  <p>${ticket.itemPrice}</p>
                  <img src="/icons/close.svg" alt="x" />
                  <p>{ticket.itemQuantity}</p>
                  <img src="/icons/pause.svg" alt="=" />
                  <p style={{ marginLeft: "15px" }}>
                    ${ticket.itemPrice * ticket.itemQuantity}
                  </p>
                </Box>
              </Box>
              {ticket.passengers?.length ? (
                <Box className="passenger-list">
                  {ticket.passengers.map((passenger: Passenger) => (
                    <Box
                      key={passenger.passportNumber}
                      className="passenger-row"
                    >
                      <span>
                        {passenger.lastName} {passenger.firstName}
                      </span>
                      <span>
                        passport ••••{passenger.passportNumber.slice(-4)}
                      </span>
                      <span className="ticket-number">
                        {passenger.ticketNumber
                          ? `e-ticket ${passenger.ticketNumber}`
                          : "e-ticket after payment"}
                      </span>
                    </Box>
                  ))}
                </Box>
              ) : null}
            </React.Fragment>
          );
        })}
      </Box>

      <Box className="total-price-box">
        <Box className="box-total">
          <p>Tickets</p>
          <p>${booking.bookingTotal - booking.bookingFee}</p>
          <img src="/icons/plus.svg" style={{ marginLeft: 20 }} alt="+" />
          <p>Service fee</p>
          <p>${booking.bookingFee}</p>
          <img src="/icons/pause.svg" style={{ marginLeft: 20 }} alt="=" />
          <p>Total</p>
          <p>${booking.bookingTotal}</p>
        </Box>
        {children}
      </Box>
    </Box>
  );
}

export function EmptyList() {
  return (
    <Box display="flex" justifyContent="center">
      <img
        src="/icons/noimage-list.svg"
        style={{ width: 300, height: 300 }}
        alt="empty"
      />
    </Box>
  );
}
