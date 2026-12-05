import React, { useEffect, useState } from "react";
import { Autocomplete, Box, Button, Stack, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import IconButton from "@mui/material/IconButton";
import { useHistory } from "react-router-dom";
import moment from "moment";
import FlightService from "../../services/FlightService";
import { FlightCities } from "../../../lib/types/flight";

export default function FlightSearchForm() {
  const history = useHistory();
  const [cities, setCities] = useState<FlightCities>({ from: [], to: [] });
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
    if (flightFrom) params.append("from", flightFrom);
    if (flightTo) params.append("to", flightTo);
    if (date) params.append("date", date);
    history.push(`/flights?${params.toString()}`);
  };

  return (
    <Box className={"search-form"}>
      <Stack className={"search-fields"}>
        <Autocomplete
          freeSolo
          options={cities.from}
          inputValue={flightFrom}
          onInputChange={(e, value) => setFlightFrom(value)}
          renderInput={(params) => <TextField {...params} label="From" />}
          className={"search-field"}
        />
        <IconButton className={"swap-btn"} onClick={swapHandler}>
          <SwapHorizIcon />
        </IconButton>
        <Autocomplete
          freeSolo
          options={cities.to}
          inputValue={flightTo}
          onInputChange={(e, value) => setFlightTo(value)}
          renderInput={(params) => <TextField {...params} label="To" />}
          className={"search-field"}
        />
        <TextField
          label="Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
          inputProps={{ min: moment().format("YYYY-MM-DD") }}
          className={"search-field"}
        />
        <Button
          variant="contained"
          color="secondary"
          className={"search-btn"}
          onClick={searchHandler}
          startIcon={<SearchIcon />}
        >
          Search
        </Button>
      </Stack>
    </Box>
  );
}
