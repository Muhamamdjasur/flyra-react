import React, { useEffect, useState } from "react";
import { Autocomplete, Box, MenuItem, Stack, TextField } from "@mui/material";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import { useHistory } from "react-router-dom";
import moment from "moment";
import FlightService from "../../services/FlightService";
import { FlightCities } from "../../../lib/types/flight";
import { MAX_TICKETS } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";

const TRIPS = [
  { label: "One Way Trip", value: "oneway" },
  { label: "Round Trip", value: "round" },
];

/** label above a white box, like the design **/
const Field = (props: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <Box className={`search-cell ${props.className ?? ""}`}>
    <span className={"search-label"}>{props.label}</span>
    <Box className={"search-box"}>{props.children}</Box>
  </Box>
);

export default function FlightSearchForm() {
  const history = useHistory();
  const [cities, setCities] = useState<FlightCities>({ from: [], to: [] });
  const [trip, setTrip] = useState<string>("oneway");
  const [flightFrom, setFlightFrom] = useState<string>("");
  const [flightTo, setFlightTo] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [returnDate, setReturnDate] = useState<string>("");
  const [passengers, setPassengers] = useState<number>(1);

  useEffect(() => {
    const flight = new FlightService();
    flight
      .getCities()
      .then((data) => setCities(data))
      .catch((err) => console.log(err));
  }, []);

  /** HANDLERS **/
  const swapHandler = () => {
    setFlightFrom(flightTo);
    setFlightTo(flightFrom);
  };

  const searchHandler = () => {
    if (trip === "round" && returnDate && date && returnDate < date) {
      sweetErrorHandling(
        "Return date must be after the departure date!"
      ).then();
      return;
    }
    const params = new URLSearchParams();
    if (trip === "round") params.append("trip", "round");
    if (flightFrom) params.append("from", flightFrom);
    if (flightTo) params.append("to", flightTo);
    if (date) params.append("date", date);
    if (trip === "round" && returnDate) params.append("return", returnDate);
    if (passengers > 1) params.append("passengers", String(passengers));
    history.push(`/flights?${params.toString()}`);
  };

  const today = moment().format("YYYY-MM-DD");

  return (
    <Box className={"search-form"}>
      <Stack className={"search-tabs"}>
        {TRIPS.map((ele) => (
          <button
            key={ele.label}
            className={trip === ele.value ? "pill active" : "pill"}
            onClick={() => setTrip(ele.value)}
          >
            {ele.label}
          </button>
        ))}
      </Stack>

      <Stack className={"search-fields"}>
        <Field label="From">
          <Autocomplete
            freeSolo
            options={cities.from}
            inputValue={flightFrom}
            onInputChange={(e, value) => setFlightFrom(value)}
            renderInput={(params) => (
              <TextField {...params} variant="standard" placeholder="City" />
            )}
          />
        </Field>
        <IconButton
          className={"swap-btn"}
          onClick={swapHandler}
          aria-label="swap"
        >
          <SwapHorizIcon fontSize="small" />
        </IconButton>
        <Field label="To">
          <Autocomplete
            freeSolo
            options={cities.to}
            inputValue={flightTo}
            onInputChange={(e, value) => setFlightTo(value)}
            renderInput={(params) => (
              <TextField {...params} variant="standard" placeholder="City" />
            )}
          />
        </Field>
        <Field label="Departure">
          <TextField
            type="date"
            variant="standard"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            inputProps={{ min: today, "aria-label": "Departure" }}
          />
        </Field>
        <Field
          label="Return Date"
          className={trip !== "round" ? "disabled" : ""}
        >
          <TextField
            type="date"
            variant="standard"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            inputProps={{ min: date || today, "aria-label": "Return" }}
            disabled={trip !== "round"}
          />
        </Field>
        <Field label="Passengers">
          <TextField
            select
            variant="standard"
            value={passengers}
            onChange={(e) => setPassengers(Number(e.target.value))}
            inputProps={{ "aria-label": "Passengers" }}
          >
            {Array.from({ length: MAX_TICKETS }, (_, i) => i + 1).map(
              (count) => (
                <MenuItem key={count} value={count}>
                  {count} {count === 1 ? "Traveler" : "Travelers"}
                </MenuItem>
              )
            )}
          </TextField>
        </Field>
        <Button
          variant="contained"
          color="secondary"
          className={"search-btn"}
          onClick={searchHandler}
        >
          Search Flights
        </Button>
      </Stack>
    </Box>
  );
}
