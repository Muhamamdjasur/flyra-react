import { createSelector } from "reselect";
import { AppRootState } from "../../../lib/types/screen";

const selectHomePage = (state: AppRootState) => state.homePage;

export const retrievePopularFlights = createSelector(
  selectHomePage,
  (HomePage) => HomePage.popularFlights
);

export const retrieveUpcomingFlights = createSelector(
  selectHomePage,
  (HomePage) => HomePage.upcomingFlights
);

export const retrieveTopUsers = createSelector(
  selectHomePage,
  (HomePage) => HomePage.topUsers
);
