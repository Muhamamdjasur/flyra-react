import { BookingStatus } from "../enums/booking.enum";
import { Flight } from "./flight";

export interface TicketInput {
  itemQuantity: number;
  flightId: string;
}

export interface Ticket {
  _id: string;
  itemQuantity: number;
  itemPrice: number;
  bookingId: string;
  flightId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Booking {
  _id: string;
  bookingTotal: number;
  bookingFee: number;
  bookingStatus: BookingStatus;
  memberId: string;
  createdAt: Date;
  updatedAt: Date;
  /** from aggregation **/
  tickets: Ticket[];
  flightData: Flight[];
}

export interface BookingInquiry {
  page: number;
  limit: number;
  bookingStatus: BookingStatus;
}

export interface BookingUpdateInput {
  bookingId: string;
  bookingStatus: BookingStatus;
}
