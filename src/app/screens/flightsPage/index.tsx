import React from "react";
import { Route, Switch, useRouteMatch } from "react-router-dom";
import ChosenFlight from "./ChosenFlight";
import Flights from "./Flights";
import { CartItem } from "../../../lib/types/search";
import "../../../css/flights.css";

interface FlightsPageProps {
  onAdd: (item: CartItem) => void;
}

export default function FlightsPage(props: FlightsPageProps) {
  const { onAdd } = props;
  const flights = useRouteMatch();

  return (
    <div className={"flights-page"}>
      <Switch>
        <Route path={`${flights.path}/:flightId`}>
          <ChosenFlight onAdd={onAdd} />
        </Route>
        <Route path={`${flights.path}`}>
          <Flights onAdd={onAdd} />
        </Route>
      </Switch>
    </div>
  );
}
