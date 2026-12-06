import React from "react";
import { Stack } from "@mui/material";
import Button from "@mui/material/Button";
import { TabPanel } from "@mui/lab";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveProcessBookings } from "./selector";
import { Booking } from "../../../lib/types/booking";
import { BookingStatus } from "../../../lib/enums/booking.enum";
import { isDeparted } from "../../../lib/time";
import { FULL_REFUND_HOURS, LATE_REFUND_RATE } from "../../../lib/config";
import BookingCard, { EmptyList } from "./BookingCard";
import useBookingUpdate from "./useBookingUpdate";

/** same rule as the backend: more than 24 hours before departure => all, else half **/
const refundOf = (booking: Booking): number => {
  const first = Math.min(
    ...booking.flightData.map((flight) =>
      new Date(flight.departureAt).getTime()
    )
  );
  const ticketMoney = booking.bookingTotal - booking.bookingFee;
  const hoursLeft = (first - Date.now()) / (60 * 60 * 1000);
  return hoursLeft > FULL_REFUND_HOURS
    ? ticketMoney
    : Math.round(ticketMoney * LATE_REFUND_RATE * 100) / 100;
};

/** REDUX SLICE & SELECTOR **/
const processBookingsRetriever = createSelector(
  retrieveProcessBookings,
  (processBookings) => ({ processBookings })
);

interface ProcessBookingsProps {
  setValue: (input: string) => void;
}

export default function ProcessBookings(props: ProcessBookingsProps) {
  const { setValue } = props;
  const { processBookings } = useSelector(processBookingsRetriever);
  const updateBooking = useBookingUpdate(setValue);

  return (
    <TabPanel value={"2"}>
      <Stack>
        {processBookings.map((booking: Booking) => {
          // before departure: cancel, after departure: complete
          const departed = booking.flightData.every((flight) =>
            isDeparted(flight.departureAt)
          );
          return (
            <BookingCard key={booking._id} booking={booking}>
              {departed ? (
                <Button
                  variant="contained"
                  color="secondary"
                  className="pay-button"
                  onClick={() =>
                    updateBooking(
                      booking._id,
                      BookingStatus.FINISH,
                      "Have you completed your flight?",
                      "3"
                    )
                  }
                >
                  Completed
                </Button>
              ) : (
                <Button
                  variant="contained"
                  color="primary"
                  className="cancel-button"
                  onClick={() =>
                    updateBooking(
                      booking._id,
                      BookingStatus.DELETE,
                      `Cancel this paid booking? You get back $${refundOf(
                        booking
                      )} (the service fee is not returned).`,
                      "2"
                    )
                  }
                >
                  Cancel
                </Button>
              )}
            </BookingCard>
          );
        })}
        {processBookings.length === 0 && <EmptyList />}
      </Stack>
    </TabPanel>
  );
}
