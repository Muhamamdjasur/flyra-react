import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import Statistics from "./Statistics";
import PopularFlights from "./PopularFlights";
import UpcomingFlights from "./UpcomingFlights";
import Advertisement from "./Advertisement";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";
import { setPopularFlights, setTopUsers, setUpcomingFlights } from "./slice";
import { Flight } from "../../../lib/types/flight";
import { Member } from "../../../lib/types/member";
import FlightService from "../../services/FlightService";
import MemberService from "../../services/MemberService";
import "../../../css/home.css";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularFlights: (data: Flight[]) => dispatch(setPopularFlights(data)),
  setUpcomingFlights: (data: Flight[]) => dispatch(setUpcomingFlights(data)),
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data)),
});

export default function HomePage() {
  const { setPopularFlights, setUpcomingFlights, setTopUsers } =
    actionDispatch(useDispatch());

  useEffect(() => {
    const flight = new FlightService();

    // POPULAR FLIGHTS
    flight
      .getFlights({ page: 1, limit: 4, order: "flightViews" })
      .then((data) => setPopularFlights(data))
      .catch((err) => console.log(err));

    // DEPARTING SOON
    flight
      .getFlights({ page: 1, limit: 4, order: "departureAt" })
      .then((data) => setUpcomingFlights(data))
      .catch((err) => console.log(err));

    // TOP USERS
    const member = new MemberService();
    member
      .getTopUsers()
      .then((data) => setTopUsers(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={"homepage"}>
      <Statistics />
      <PopularFlights />
      <UpcomingFlights />
      <Advertisement />
      <ActiveUsers />
      <Events />
    </div>
  );
}
