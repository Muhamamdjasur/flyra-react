import React from "react";
import { Stack } from "@mui/material";
import Button from "@mui/material/Button";
import { TabPanel } from "@mui/lab";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { useHistory } from "react-router-dom";
import { retrievePausedBookings } from "./selector";
import { Booking } from "../../../lib/types/booking";
import { BookingStatus } from "../../../lib/enums/booking.enum";
import BookingCard, { EmptyList } from "./BookingCard";
import useBookingUpdate from "./useBookingUpdate";

/** REDUX SLICE & SELECTOR **/
const pausedBookingsRetriever = createSelector(
  retrievePausedBookings,
  (pausedBookings) => ({ pausedBookings })
);

interface PausedBookingsProps {
  setValue: (input: string) => void;
}

export default function PausedBookings(props: PausedBookingsProps) {
  const { setValue } = props;
  const { pausedBookings } = useSelector(pausedBookingsRetriever);
  const updateBooking = useBookingUpdate(setValue);
  const history = useHistory();

  return (
    <TabPanel value={"1"}>
      <Stack>
        {pausedBookings.map((booking: Booking) => (
          <BookingCard key={booking._id} booking={booking}>
            <Button
              variant="contained"
              color="primary"
              className="cancel-button"
              onClick={() =>
                updateBooking(
                  booking._id,
                  BookingStatus.DELETE,
                  "Do you want to cancel the booking?",
                  "1"
                )
              }
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              color="secondary"
              className="pay-button"
              onClick={() => history.push(`/payment/${booking._id}`)}
            >
              Payment
            </Button>
          </BookingCard>
        ))}
        {pausedBookings.length === 0 && <EmptyList />}
      </Stack>
    </TabPanel>
  );
}
