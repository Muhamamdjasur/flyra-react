import { Member } from "./member";
import { Booking } from "./booking";
import { Flight } from "./flight";

/** REACT APP STATE **/
export interface AppRootState {
  homePage: HomePageState;
  flightsPage: FlightsPageState;
  bookingsPage: BookingsPageState;
}

/** HOMEPAGE **/
export interface HomePageState {
  popularFlights: Flight[];
  upcomingFlights: Flight[];
  topUsers: Member[];
}

/** FLIGHTS PAGE **/
export interface FlightsPageState {
  agency: Member | null;
  chosenFlight: Flight | null;
  flights: Flight[];
}

/** BOOKINGS PAGE **/
export interface BookingsPageState {
  pausedBookings: Booking[];
  processBookings: Booking[];
  finishedBookings: Booking[];
}
