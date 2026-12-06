import axios from "axios";
import { serverApi } from "../../lib/config";
import { Flight, FlightCities, FlightInquiry } from "../../lib/types/flight";

class FlightService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  public async getFlights(input: FlightInquiry): Promise<Flight[]> {
    try {
      const params = new URLSearchParams({
        order: input.order,
        page: String(input.page),
        limit: String(input.limit),
      });
      // only the filled filters are sent
      if (input.flightCollection) params.append("flightCollection", input.flightCollection);
      if (input.flightClass) params.append("flightClass", input.flightClass);
      if (input.flightFrom) params.append("flightFrom", input.flightFrom);
      if (input.flightTo) params.append("flightTo", input.flightTo);
      if (input.date) params.append("date", input.date);
      if (input.search) params.append("search", input.search);

      const url = `${this.path}/flight/all?${params.toString()}`;
      const result = await axios.get(url);
      console.log("getFlights:", result);

      return result.data;
    } catch (err) {
      console.log("Error, getFlights:", err);
      throw err;
    }
  }

  public async getCities(): Promise<FlightCities> {
    try {
      const url = `${this.path}/flight/cities`;
      const result = await axios.get(url);

      return result.data;
    } catch (err) {
      console.log("Error, getCities:", err);
      throw err;
    }
  }

  public async likeFlight(flightId: string): Promise<Flight> {
    try {
      const url = `${this.path}/flight/like/${flightId}`;
      const result = await axios.post(url, {}, { withCredentials: true });
      console.log("likeFlight:", result);

      return result.data;
    } catch (err) {
      console.log("Error, likeFlight:", err);
      throw err;
    }
  }

  public async getLikedFlights(): Promise<Flight[]> {
    try {
      const url = `${this.path}/flight/liked`;
      const result = await axios.get(url, { withCredentials: true });

      return result.data;
    } catch (err) {
      console.log("Error, getLikedFlights:", err);
      throw err;
    }
  }

  public async getFlight(flightId: string): Promise<Flight> {
    try {
      const url = `${this.path}/flight/${flightId}`;
      const result = await axios.get(url, { withCredentials: true });
      console.log("getFlight:", result);

      return result.data;
    } catch (err) {
      console.log("Error, getFlight:", err);
      throw err;
    }
  }
}

export default FlightService;
