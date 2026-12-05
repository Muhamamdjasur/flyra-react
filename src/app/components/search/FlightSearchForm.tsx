import React, { useEffect, useState } from "react";
import { Autocomplete, Box, Stack, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import IconButton from "@mui/material/IconButton";
import { useHistory } from "react-router-dom";
import moment from "moment";
import FlightService from "../../services/FlightService";
import { FlightCities } from "../../../lib/types/flight";
import { FlightCollection } from "../../../lib/enums/flight.enum";

const COLLECTIONS = [
  { label: "All flights", value: "" },
  { label: "International", value: FlightCollection.INTERNATIONAL },
  { label: "Domestic", value: FlightCollection.DOMESTIC },
];

export default function FlightSearchForm() {
  const history = useHistory();
  const [cities, setCities] = useState<FlightCities>({ from: [], to: [] });
  const [collection, setCollection] = useState<string>("");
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
    const params = new URLSearchParams();
    if (collection) params.append("collection", collection);
    if (flightFrom) params.append("from", flightFrom);
    if (flightTo) params.append("to", flightTo);
    if (date) params.append("date", date);
    history.push(`/flights?${params.toString()}`);
  };

  return (
    <Box className={"search-form"}>
      <Stack className={"search-tabs"}>
        {COLLECTIONS.map((ele) => (
          <button
            key={ele.label}
            className={collection === ele.value ? "pill active" : "pill"}
            onClick={() => setCollection(ele.value)}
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
              <TextField {...params} label="From" variant="standard" placeholder="City" />
            )}
            className={"search-field"}
          />
          <IconButton className={"swap-btn"} onClick={swapHandler} aria-label="swap">
            <SwapHorizIcon fontSize="small" />
          </IconButton>
          <Autocomplete
            freeSolo
            options={cities.to}
            inputValue={flightTo}
            onInputChange={(e, value) => setFlightTo(value)}
            renderInput={(params) => (
              <TextField {...params} label="To" variant="standard" placeholder="City" />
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
        <IconButton className={"search-btn"} onClick={searchHandler} aria-label="search">
          <SearchIcon />
        </IconButton>
      </Stack>
    </Box>
  );
}
