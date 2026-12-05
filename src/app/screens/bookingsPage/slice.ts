import { createSlice } from "@reduxjs/toolkit";
import { BookingsPageState } from "../../../lib/types/screen";

const initialState: BookingsPageState = {
  pausedBookings: [],
  processBookings: [],
  finishedBookings: [],
};

const bookingsPageSlice = createSlice({
  name: "bookingsPage",
  initialState,
  reducers: {
    setPausedBookings: (state, action) => {
      state.pausedBookings = action.payload;
    },
    setProcessBookings: (state, action) => {
      state.processBookings = action.payload;
    },
    setFinishedBookings: (state, action) => {
      state.finishedBookings = action.payload;
    },
  },
});

export const { setPausedBookings, setProcessBookings, setFinishedBookings } =
  bookingsPageSlice.actions;

const BookingsPageReducer = bookingsPageSlice.reducer;
export default BookingsPageReducer;
