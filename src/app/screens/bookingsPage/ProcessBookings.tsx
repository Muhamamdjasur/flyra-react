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
import BookingCard, { EmptyList } from "./BookingCard";
import useBookingUpdate from "./useBookingUpdate";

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
          const departed = booking.flightData.every((flight) => isDeparted(flight.departureAt));
          return (
            <BookingCard key={booking._id} booking={booking}>
              {departed ? (
                <Button
                  variant="contained"
                  color="secondary"
                  className="pay-button"
                  onClick={() =>
                    updateBooking(booking._id, BookingStatus.FINISH, "Have you completed your flight?", "3")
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
                    updateBooking(booking._id, BookingStatus.DELETE, "Do you want to cancel this paid booking?", "2")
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
