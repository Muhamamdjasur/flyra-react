import { createSelector } from "reselect";
import { AppRootState } from "../../../lib/types/screen";

const selectBookingsPage = (state: AppRootState) => state.bookingsPage;

export const retrievePausedBookings = createSelector(
  selectBookingsPage,
  (BookingsPage) => BookingsPage.pausedBookings
);

export const retrieveProcessBookings = createSelector(
  selectBookingsPage,
  (BookingsPage) => BookingsPage.processBookings
);

export const retrieveFinishedBookings = createSelector(
  selectBookingsPage,
  (BookingsPage) => BookingsPage.finishedBookings
);
