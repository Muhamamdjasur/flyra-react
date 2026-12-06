import {
  FlightClass,
  FlightCollection,
  FlightStatus,
} from "../enums/flight.enum";

export interface Flight {
  _id: string;
  flightStatus: FlightStatus;
  flightCollection: FlightCollection;
  flightNumber: string;
  flightAirline: string;
  flightFrom: string;
  flightTo: string;
  departureAt: string;
  arrivalAt: string;
  flightClass: FlightClass;
  flightBaggage: number;
  flightPrice: number;
  flightLeftSeats: number;
  flightDesc?: string;
  flightImages: string[];
  flightViews: number;
  flightLikes: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface FlightInquiry {
  order: string;
  page: number;
  limit: number;
  flightCollection?: FlightCollection;
  flightClass?: FlightClass;
  flightFrom?: string;
  flightTo?: string;
  date?: string; // YYYY-MM-DD
  search?: string;
}

export interface FlightCities {
  from: string[];
  to: string[];
}
