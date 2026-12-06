import { PassengerGender } from "../enums/passenger.enum";

export interface PassengerInput {
  firstName: string;
  lastName: string;
  gender: PassengerGender | "";
  birthDate: string; // YYYY-MM-DD
  nationality: string;
  passportNumber: string;
  passportExpiry: string; // YYYY-MM-DD
}

export interface Passenger extends PassengerInput {
  ticketNumber?: string; // given after the payment
}

export const emptyPassenger = (): PassengerInput => ({
  firstName: "",
  lastName: "",
  gender: "",
  birthDate: "",
  nationality: "",
  passportNumber: "",
  passportExpiry: "",
});
