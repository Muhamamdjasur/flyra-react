import React, { useEffect, useState } from "react";
import { Box, Button, Container, Stack } from "@mui/material";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import AirlineSeatReclineNormalIcon from "@mui/icons-material/AirlineSeatReclineNormal";
import { Link, Redirect, useHistory } from "react-router-dom";
import { Flight } from "../../../lib/types/flight";
import { FlightStatus } from "../../../lib/enums/flight.enum";
import { imageUrl } from "../../../lib/config";
import {
  formatDate,
  formatDuration,
  formatTime,
  isDeparted,
} from "../../../lib/time";
import FlightService from "../../services/FlightService";
import LikeButton from "../../components/like/LikeButton";
import { useGlobals } from "../../hooks/useGlobal";
import "../../../css/saved.css";

export default function SavedPage() {
  const { authMember, likedIds } = useGlobals();
  const history = useHistory();
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loaded, setLoaded] = useState<boolean>(false);

  useEffect(() => {
    if (!authMember) return;
    const flight = new FlightService();
    flight
      .getLikedFlights()
      .then((data) => setFlights(data))
      .catch((err) => console.log(err))
      .finally(() => setLoaded(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!authMember) return <Redirect to="/" />;

  // an unliked flight leaves the list at once
  const savedFlights = flights.filter((flight) =>
    likedIds.includes(flight._id)
  );

  return (
    <div className={"saved-page"}>
      <Container>
        <Box className={"saved-title"}>Saved flights</Box>
        <p className={"saved-subtitle"}>
          Flights you liked. Book them before the seats are gone.
        </p>

        <Stack className={"saved-list"}>
          {savedFlights.map((flight: Flight) => {
            const available =
              flight.flightStatus === FlightStatus.PROCESS &&
              !isDeparted(flight.departureAt) &&
              flight.flightLeftSeats > 0;
            return (
              <Box
                key={flight._id}
                className={
                  available ? "saved-card" : "saved-card not-available"
                }
                onClick={() =>
                  available && history.push(`/flights/${flight._id}`)
                }
              >
                <img
                  src={imageUrl(flight.flightImages[0])}
                  className={"saved-img"}
                  alt=""
                />
                <Box className={"saved-info"}>
                  <div className={"flight-route"}>
                    {flight.flightFrom}
                    <FlightTakeoffIcon fontSize="small" />
                    {flight.flightTo}
                  </div>
                  <span>
                    {formatDate(flight.departureAt)} ·{" "}
                    {formatTime(flight.departureAt)} –{" "}
                    {formatTime(flight.arrivalAt)} (
                    {formatDuration(flight.departureAt, flight.arrivalAt)})
                  </span>
                  <span>
                    {flight.flightAirline} · {flight.flightNumber} ·{" "}
                    {flight.flightClass}
                  </span>
                </Box>
                <Box className={"saved-side"}>
                  <span className={"saved-price"}>${flight.flightPrice}</span>
                  <span className={"saved-seats"}>
                    <AirlineSeatReclineNormalIcon fontSize="small" />
                    {available
                      ? `${flight.flightLeftSeats} seats`
                      : "Not available"}
                  </span>
                </Box>
                <Box className={"saved-actions"}>
                  <LikeButton flightId={flight._id} />
                  <Button
                    variant="contained"
                    color="secondary"
                    disabled={!available}
                    onClick={(e) => {
                      e.stopPropagation();
                      history.push(`/checkout/${flight._id}`);
                    }}
                  >
                    Book now
                  </Button>
                </Box>
              </Box>
            );
          })}

          {loaded && savedFlights.length === 0 && (
            <Box className={"saved-empty"}>
              <p>No saved flights yet. Tap the heart on a flight to save it.</p>
              <Link to="/flights">
                <Button variant="contained" color="secondary">
                  Find flights
                </Button>
              </Link>
            </Box>
          )}
        </Stack>
      </Container>
    </div>
  );
}
