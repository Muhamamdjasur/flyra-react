import React from "react";
import { Stack } from "@mui/material";
import { TabPanel } from "@mui/lab";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveFinishedBookings } from "./selector";
import { Booking } from "../../../lib/types/booking";
import BookingCard, { EmptyList } from "./BookingCard";

/** REDUX SLICE & SELECTOR **/
const finishedBookingsRetriever = createSelector(
  retrieveFinishedBookings,
  (finishedBookings) => ({ finishedBookings })
);

export default function FinishedBookings() {
  const { finishedBookings } = useSelector(finishedBookingsRetriever);

  return (
    <TabPanel value={"3"}>
      <Stack>
        {finishedBookings.map((booking: Booking) => (
          <BookingCard key={booking._id} booking={booking} />
        ))}
        {finishedBookings.length === 0 && <EmptyList />}
      </Stack>
    </TabPanel>
  );
}
