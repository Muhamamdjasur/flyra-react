import React from "react";
import { Route, Switch, useRouteMatch } from "react-router-dom";
import ChosenFlight from "./ChosenFlight";
import Flights from "./Flights";
import "../../../css/flights.css";

export default function FlightsPage() {
  const flights = useRouteMatch();

  return (
    <div className={"flights-page"}>
      <Switch>
        <Route path={`${flights.path}/:flightId`}>
          <ChosenFlight />
        </Route>
        <Route path={`${flights.path}`}>
          <Flights />
        </Route>
      </Switch>
    </div>
  );
}
