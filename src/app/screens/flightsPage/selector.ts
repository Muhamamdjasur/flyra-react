import { createSelector } from "reselect";
import { AppRootState } from "../../../lib/types/screen";

const selectFlightsPage = (state: AppRootState) => state.flightsPage;

export const retrieveAgency = createSelector(
  selectFlightsPage,
  (FlightsPage) => FlightsPage.agency
);

export const retrieveChosenFlight = createSelector(
  selectFlightsPage,
  (FlightsPage) => FlightsPage.chosenFlight
);

export const retrieveFlights = createSelector(
  selectFlightsPage,
  (FlightsPage) => FlightsPage.flights
);
