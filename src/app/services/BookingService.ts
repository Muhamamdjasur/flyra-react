import axios from "axios";
import { serverApi } from "../../lib/config";
import {
  Booking,
  BookingInput,
  BookingInquiry,
  BookingUpdateInput,
  PaymentInput,
} from "../../lib/types/booking";

class BookingService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async createBooking(input: BookingInput): Promise<Booking> {
    try {
      // price is not sent: the backend reads it from the database
      const url = `${this.path}/booking/create`;
      const result = await axios.post(url, input, { withCredentials: true });
      console.log("createBooking:", result);

      return result.data;
    } catch (err) {
      console.log("Error, createBooking:", err);
      throw err;
    }
  }

  public async getMyBookings(input: BookingInquiry): Promise<Booking[]> {
    try {
      const url = `${this.path}/booking/all`;
      const query = `?page=${input.page}&limit=${input.limit}&bookingStatus=${input.bookingStatus}`;
      const result = await axios.get(url + query, { withCredentials: true });
      console.log("getMyBookings:", result);

      return result.data;
    } catch (err) {
      console.log("Error, getMyBookings:", err);
      throw err;
    }
  }

  public async getBooking(bookingId: string): Promise<Booking> {
    try {
      const url = `${this.path}/booking/${bookingId}`;
      const result = await axios.get(url, { withCredentials: true });

      return result.data;
    } catch (err) {
      console.log("Error, getBooking:", err);
      throw err;
    }
  }

  public async payBooking(input: PaymentInput): Promise<Booking> {
    try {
      const url = `${this.path}/booking/pay`;
      const result = await axios.post(url, input, { withCredentials: true });
      console.log("payBooking:", result);

      return result.data;
    } catch (err) {
      console.log("Error, payBooking:", err);
      throw err;
    }
  }

  public async updateBooking(input: BookingUpdateInput): Promise<Booking> {
    try {
      const url = `${this.path}/booking/update`;
      const result = await axios.post(url, input, { withCredentials: true });
      console.log("updateBooking:", result);

      return result.data;
    } catch (err) {
      console.log("Error, updateBooking:", err);
      throw err;
    }
  }
}

export default BookingService;
