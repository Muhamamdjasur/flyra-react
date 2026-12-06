import { BookingStatus } from "../enums/booking.enum";
import { Flight } from "./flight";
import { Passenger, PassengerInput } from "./passenger";
import { PaymentMethod } from "../enums/payment.enum";

export interface TicketInput {
  itemQuantity: number;
  flightId: string;
  passengers: PassengerInput[];
}

export interface BookingInput {
  contactEmail: string;
  contactPhone: string;
  items: TicketInput[];
}

export interface Ticket {
  _id: string;
  itemQuantity: number;
  itemPrice: number;
  passengers?: Passenger[]; // old bookings have no passengers
  bookingId: string;
  flightId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Booking {
  _id: string;
  bookingCode?: string; // PNR, for example FLAB23
  bookingTotal: number;
  bookingFee: number;
  bookingStatus: BookingStatus;
  contactEmail?: string;
  contactPhone?: string;
  paymentDeadline?: string; // unpaid booking is cancelled after this time
  paymentMethod?: PaymentMethod;
  paidAt?: string;
  refundAmount?: number; // money back after a cancel
  cancelledAt?: string;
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

export interface PaymentInput {
  bookingId: string;
  paymentMethod: PaymentMethod; // card numbers are never sent
}

export interface BookingUpdateInput {
  bookingId: string;
  bookingStatus: BookingStatus;
}
