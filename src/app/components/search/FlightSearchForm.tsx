import React, { useEffect, useState } from "react";
import { Autocomplete, Box, Stack, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import IconButton from "@mui/material/IconButton";
import { useHistory } from "react-router-dom";
import moment from "moment";
import FlightService from "../../services/FlightService";
import { FlightCities } from "../../../lib/types/flight";
import { sweetErrorHandling } from "../../../lib/sweetAlert";

const TRIPS = [
  { label: "One way", value: "oneway" },
  { label: "Round trip", value: "round" },
];

export default function FlightSearchForm() {
  const history = useHistory();
  const [cities, setCities] = useState<FlightCities>({ from: [], to: [] });
  const [trip, setTrip] = useState<string>("oneway");
  const [returnDate, setReturnDate] = useState<string>("");
  const [flightFrom, setFlightFrom] = useState<string>("");
  const [flightTo, setFlightTo] = useState<string>("");
  const [date, setDate] = useState<string>("");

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
    history.push(`/flights?${params.toString()}`);
  };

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
        <Stack className={"route-pair"}>
          <Autocomplete
            freeSolo
            options={cities.from}
            inputValue={flightFrom}
            onInputChange={(e, value) => setFlightFrom(value)}
            renderInput={(params) => (
              <TextField
                {...params}
                label="From"
                variant="standard"
                placeholder="City"
                InputLabelProps={{ ...params.InputLabelProps, shrink: true }}
              />
            )}
            className={"search-field"}
          />
          <IconButton
            className={"swap-btn"}
            onClick={swapHandler}
            aria-label="swap"
          >
            <SwapHorizIcon fontSize="small" />
          </IconButton>
          <Autocomplete
            freeSolo
            options={cities.to}
            inputValue={flightTo}
            onInputChange={(e, value) => setFlightTo(value)}
            renderInput={(params) => (
              <TextField
                {...params}
                label="To"
                variant="standard"
                placeholder="City"
                InputLabelProps={{ ...params.InputLabelProps, shrink: true }}
              />
            )}
            className={"search-field"}
          />
        </Stack>
        <TextField
          label="Departure"
          type="date"
          variant="standard"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
          inputProps={{ min: moment().format("YYYY-MM-DD") }}
          className={"search-field date-field"}
        />
        <TextField
          label="Return"
          type="date"
          variant="standard"
          value={returnDate}
          onChange={(e) => setReturnDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
          inputProps={{ min: date || moment().format("YYYY-MM-DD") }}
          className={"search-field date-field"}
          disabled={trip !== "round"}
        />
        <IconButton
          className={"search-btn"}
          onClick={searchHandler}
          aria-label="search"
        >
          <SearchIcon />
        </IconButton>
      </Stack>
    </Box>
  );
}
