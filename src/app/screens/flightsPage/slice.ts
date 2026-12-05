import { createSlice } from "@reduxjs/toolkit";
import { FlightsPageState } from "../../../lib/types/screen";

const initialState: FlightsPageState = {
  agency: null,
  chosenFlight: null,
  flights: [],
};

const flightsPageSlice = createSlice({
  name: "flightsPage",
  initialState,
  reducers: {
    setAgency: (state, action) => {
      state.agency = action.payload;
    },
    setChosenFlight: (state, action) => {
      state.chosenFlight = action.payload;
    },
    setFlights: (state, action) => {
      state.flights = action.payload;
    },
  },
});

export const { setAgency, setChosenFlight, setFlights } =
  flightsPageSlice.actions;

const FlightsPageReducer = flightsPageSlice.reducer;
export default FlightsPageReducer;
