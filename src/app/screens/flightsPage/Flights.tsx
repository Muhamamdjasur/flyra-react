import React, { ChangeEvent, useEffect, useState } from "react";
import {
  Autocomplete,
  Box,
  Button,
  Container,
  Stack,
  TextField,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import AirlineSeatReclineNormalIcon from "@mui/icons-material/AirlineSeatReclineNormal";
import ClearIcon from "@mui/icons-material/Clear";
import Badge from "@mui/material/Badge";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { createSelector } from "reselect";
import { useHistory, useLocation } from "react-router-dom";
import { setFlights } from "./slice";
import { retrieveFlights } from "./selector";
import { Flight, FlightCities, FlightInquiry } from "../../../lib/types/flight";
import { FlightCollection } from "../../../lib/enums/flight.enum";
import LikeButton from "../../components/like/LikeButton";
import { useGlobals } from "../../hooks/useGlobal";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import FlightService from "../../services/FlightService";
import { imageUrl, Messages } from "../../../lib/config";
import { formatDate, formatDuration, formatTime } from "../../../lib/time";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setFlights: (data: Flight[]) => dispatch(setFlights(data)),
});
const flightsRetriever = createSelector(retrieveFlights, (flights) => ({
  flights,
}));

const ORDERS = [
  { label: "New", value: "createdAt" },
  { label: "Cheapest", value: "flightPrice" },
  { label: "Soonest", value: "departureAt" },
  { label: "Popular", value: "flightViews" },
];

/** ?from=Seoul&to=Tashkent&date=2026-12-20 => inquiry **/
const inquiryFromUrl = (search: string): FlightInquiry => {
  const query = new URLSearchParams(search);
  return {
    page: 1,
    limit: 8,
    order: query.get("order") ?? "departureAt",
    flightFrom: query.get("from") ?? "",
    flightTo: query.get("to") ?? "",
    date: query.get("date") ?? "",
    flightCollection:
      (query.get("collection") as FlightCollection) || undefined,
    search: "",
  };
};

type TripType = "oneway" | "round";

export default function Flights() {
  const { setFlights } = actionDispatch(useDispatch());
  const { flights } = useSelector(flightsRetriever);
  const { authMember } = useGlobals();
  const location = useLocation();
  const history = useHistory();
  const [flightSearch, setFlightSearch] = useState<FlightInquiry>(
    inquiryFromUrl(location.search)
  );
  /** ROUND TRIP: step 1 departure flight, step 2 return flight **/
  const [tripType, setTripType] = useState<TripType>(
    new URLSearchParams(location.search).get("trip") === "round"
      ? "round"
      : "oneway"
  );
  const [returnDate, setReturnDate] = useState<string>(
    new URLSearchParams(location.search).get("return") ?? ""
  );
  const [outbound, setOutbound] = useState<Flight | null>(null);
  /** passengers from the home search: carried to the checkout **/
  const passengers = Math.max(
    1,
    Number(new URLSearchParams(location.search).get("passengers")) || 1
  );
  const passengersQuery = passengers > 1 ? `passengers=${passengers}` : "";
  const round = tripType === "round";
  const choosingReturn = round && outbound !== null;
  const [searchText, setSearchText] = useState<string>("");
  const [cities, setCities] = useState<FlightCities>({ from: [], to: [] });

  useEffect(() => {
    const flight = new FlightService();
    flight
      .getCities()
      .then((data) => setCities(data))
      .catch((err) => console.log(err));
  }, []);

  /** a new search from the home page **/
  useEffect(() => {
    const query = new URLSearchParams(location.search);
    setFlightSearch(inquiryFromUrl(location.search));
    setTripType(query.get("trip") === "round" ? "round" : "oneway");
    setReturnDate(query.get("return") ?? "");
    setOutbound(null);
    setSearchText("");
  }, [location.search]);

  useEffect(() => {
    // step 2 of a round trip: the same way back on the return day
    const inquiry: FlightInquiry = choosingReturn
      ? {
          ...flightSearch,
          flightFrom: outbound.flightTo,
          flightTo: outbound.flightFrom,
          date: returnDate,
          search: "",
        }
      : flightSearch;

    const flight = new FlightService();
    flight
      .getFlights(inquiry)
      .then((data) =>
        setFlights(
          choosingReturn
            ? data.filter(
                (ele) =>
                  new Date(ele.departureAt) > new Date(outbound.arrivalAt)
              )
            : data
        )
      )
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flightSearch, outbound, returnDate]);

  useEffect(() => {
    if (searchText === "" && flightSearch.search)
      setFlightSearch({ ...flightSearch, page: 1, search: "" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  /** HANDLERS **/
  const changeSearch = (change: Partial<FlightInquiry>) => {
    setOutbound(null); // a new search starts the round trip again
    setFlightSearch({ ...flightSearch, page: 1, ...change });
  };

  const tripTypeHandler = (next: TripType) => {
    setTripType(next);
    setOutbound(null);
    if (next === "oneway") setReturnDate("");
  };

  const searchCollectionHandler = (collection?: FlightCollection) => {
    changeSearch({ flightCollection: collection });
  };

  const searchOrderHandler = (order: string) => {
    changeSearch({ order: order });
  };

  const searchFlightHandler = () => {
    changeSearch({ search: searchText });
  };

  const clearFiltersHandler = () => {
    setSearchText("");
    history.push("/flights");
  };

  const paginationHandler = (e: ChangeEvent<any>, value: number) => {
    setFlightSearch({ ...flightSearch, page: value });
  };

  const chooseFlightHandler = (flight: Flight) => {
    if (!round) {
      history.push(
        `/flights/${flight._id}${passengersQuery ? `?${passengersQuery}` : ""}`
      );
      return;
    }
    if (!outbound) {
      setOutbound(flight); // step 2: return flights
      setFlightSearch({ ...flightSearch, page: 1 });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!authMember) {
      sweetErrorHandling(Messages.error2).then();
      return;
    }
    history.push(
      `/checkout/${outbound._id}?return=${flight._id}${
        passengersQuery ? `&${passengersQuery}` : ""
      }`
    );
  };

  return (
    <div className={"flights"}>
      <Container>
        <Stack flexDirection={"column"} alignItems={"center"}>
          <Stack className={"avatar-big-box"}>
            <Box className="category-title">Find your flight</Box>
            <Box className="search-box">
              <TextField
                variant="outlined"
                className="text-field"
                placeholder="City, airline or flight number"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      {searchText && (
                        <IconButton
                          aria-label="clear text"
                          onClick={() => setSearchText("")}
                          edge="end"
                          size="small"
                        >
                          <ClearIcon />
                        </IconButton>
                      )}
                    </InputAdornment>
                  ),
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") searchFlightHandler();
                }}
              />
              <Button
                variant="contained"
                color="secondary"
                className="search-button"
                onClick={searchFlightHandler}
              >
                Search <SearchIcon className="search-icon" />
              </Button>
            </Box>
          </Stack>

          <Stack className={"trip-type-section"}>
            {(["oneway", "round"] as TripType[]).map((type) => (
              <button
                key={type}
                className={tripType === type ? "pill active" : "pill"}
                onClick={() => tripTypeHandler(type)}
              >
                {type === "oneway" ? "One way" : "Round trip"}
              </button>
            ))}
          </Stack>

          <Stack className={"route-filter-section"}>
            <Autocomplete
              options={cities.from}
              value={flightSearch.flightFrom || null}
              onChange={(e, value) => changeSearch({ flightFrom: value ?? "" })}
              renderInput={(params) => <TextField {...params} label="From" />}
              className={"route-field"}
            />
            <Autocomplete
              options={cities.to}
              value={flightSearch.flightTo || null}
              onChange={(e, value) => changeSearch({ flightTo: value ?? "" })}
              renderInput={(params) => <TextField {...params} label="To" />}
              className={"route-field"}
            />
            <TextField
              label="Date"
              type="date"
              value={flightSearch.date}
              onChange={(e) => changeSearch({ date: e.target.value })}
              InputLabelProps={{ shrink: true }}
              className={"route-field"}
            />
            {round && (
              <TextField
                label="Return"
                type="date"
                value={returnDate}
                onChange={(e) => {
                  setOutbound(null);
                  setReturnDate(e.target.value);
                }}
                InputLabelProps={{ shrink: true }}
                inputProps={{ min: flightSearch.date || undefined }}
                className={"route-field"}
              />
            )}
            <Button variant="outlined" onClick={clearFiltersHandler}>
              Clear
            </Button>
          </Stack>

          <Stack className={"dishes-filter-section"}>
            <Stack className={"dishes-filter-box"}>
              {ORDERS.map((order) => (
                <Button
                  key={order.value}
                  variant={"contained"}
                  color={
                    flightSearch.order === order.value ? "secondary" : "primary"
                  }
                  className={"order"}
                  onClick={() => searchOrderHandler(order.value)}
                >
                  {order.label}
                </Button>
              ))}
            </Stack>
          </Stack>

          <Stack className={"list-category-section"}>
            <Stack className={"product-category"}>
              <div className={"category-main"}>
                <Button
                  variant={"contained"}
                  color={
                    !flightSearch.flightCollection ? "secondary" : "primary"
                  }
                  onClick={() => searchCollectionHandler(undefined)}
                >
                  All
                </Button>
                <Button
                  variant={"contained"}
                  color={
                    flightSearch.flightCollection ===
                    FlightCollection.INTERNATIONAL
                      ? "secondary"
                      : "primary"
                  }
                  onClick={() =>
                    searchCollectionHandler(FlightCollection.INTERNATIONAL)
                  }
                >
                  International
                </Button>
                <Button
                  variant={"contained"}
                  color={
                    flightSearch.flightCollection === FlightCollection.DOMESTIC
                      ? "secondary"
                      : "primary"
                  }
                  onClick={() =>
                    searchCollectionHandler(FlightCollection.DOMESTIC)
                  }
                >
                  Domestic
                </Button>
              </div>
            </Stack>

            <Stack className={"product-wrapper"}>
              {round && (
                <Box className={"trip-banner"}>
                  {!outbound ? (
                    <span>
                      <b>Step 1 of 2:</b> choose your departure flight
                    </span>
                  ) : (
                    <>
                      <span>
                        <b>Step 2 of 2:</b> choose your return flight ·
                        departure{" "}
                        <b>
                          {outbound.flightNumber} {outbound.flightFrom} →{" "}
                          {outbound.flightTo}
                        </b>
                        , {formatDate(outbound.departureAt)}
                      </span>
                      <Button size="small" onClick={() => setOutbound(null)}>
                        Change
                      </Button>
                    </>
                  )}
                </Box>
              )}
              {flights.length !== 0 ? (
                flights.map((flight: Flight) => {
                  const imagePath = imageUrl(flight.flightImages[0]);
                  const soldOut = flight.flightLeftSeats === 0;
                  return (
                    <Stack
                      key={flight._id}
                      className={"product-card"}
                      onClick={() => chooseFlightHandler(flight)}
                    >
                      <Stack
                        className={"product-img"}
                        sx={{ backgroundImage: `url(${imagePath})` }}
                      >
                        <div className={"flight-badge"}>
                          {flight.flightClass}
                        </div>
                        <LikeButton
                          flightId={flight._id}
                          className={"shop-btn"}
                          onLiked={(result) =>
                            setFlights(
                              flights.map((ele) =>
                                ele._id === result._id ? result : ele
                              )
                            )
                          }
                        />
                        <Button className={"view-btn"}>
                          <Badge
                            badgeContent={flight.flightViews}
                            color="secondary"
                          >
                            <RemoveRedEyeIcon
                              sx={{
                                color:
                                  flight.flightViews === 0 ? "gray" : "white",
                              }}
                            />
                          </Badge>
                        </Button>
                      </Stack>
                      <Box className={"product-desc"}>
                        <div className={"flight-route"}>
                          {flight.flightFrom}
                          <FlightTakeoffIcon fontSize="small" />
                          {flight.flightTo}
                        </div>
                        <div className={"flight-time"}>
                          {formatDate(flight.departureAt)} ·{" "}
                          {formatTime(flight.departureAt)} –{" "}
                          {formatTime(flight.arrivalAt)} (
                          {formatDuration(flight.departureAt, flight.arrivalAt)}
                          )
                        </div>
                        <div className={"flight-airline"}>
                          {flight.flightAirline} · {flight.flightNumber}
                        </div>
                        <div className={"flight-bottom"}>
                          <span className={"flight-price"}>
                            ${flight.flightPrice}
                          </span>
                          <span
                            className={
                              soldOut ? "flight-seats sold-out" : "flight-seats"
                            }
                          >
                            <AirlineSeatReclineNormalIcon fontSize="small" />
                            {soldOut
                              ? "Sold out"
                              : `${flight.flightLeftSeats} seats`}
                          </span>
                        </div>
                      </Box>
                    </Stack>
                  );
                })
              ) : (
                <Box className={"no-data"}>
                  {choosingReturn
                    ? "No return flights after your departure. Try another return date!"
                    : "Flights are not available!"}
                </Box>
              )}
            </Stack>
          </Stack>

          <Stack className={"pagination-section"}>
            <Pagination
              count={
                flights.length === flightSearch.limit
                  ? flightSearch.page + 1
                  : flightSearch.page
              }
              page={flightSearch.page}
              renderItem={(item) => (
                <PaginationItem
                  components={{
                    previous: ArrowBackIcon,
                    next: ArrowForwardIcon,
                  }}
                  {...item}
                  color={"secondary"}
                />
              )}
              onChange={paginationHandler}
            />
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
