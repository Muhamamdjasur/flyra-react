import React, { useEffect } from "react";
import { Box, Button, Container, Stack } from "@mui/material";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import FlightLandIcon from "@mui/icons-material/FlightLand";
import LuggageIcon from "@mui/icons-material/Luggage";
import AirlineSeatReclineNormalIcon from "@mui/icons-material/AirlineSeatReclineNormal";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { createSelector } from "reselect";
import { useParams } from "react-router-dom";
import Divider from "../../components/divider";
import { setAgency, setChosenFlight } from "./slice";
import { retrieveAgency, retrieveChosenFlight } from "./selector";
import { Flight } from "../../../lib/types/flight";
import { Member } from "../../../lib/types/member";
import { CartItem } from "../../../lib/types/search";
import FlightService from "../../services/FlightService";
import MemberService from "../../services/MemberService";
import { serverApi } from "../../../lib/config";
import { formatDate, formatDuration, formatTime } from "../../../lib/time";
import { toCartItem } from "./Flights";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setAgency: (data: Member) => dispatch(setAgency(data)),
  setChosenFlight: (data: Flight | null) => dispatch(setChosenFlight(data)),
});
const chosenFlightRetriever = createSelector(
  retrieveChosenFlight,
  (chosenFlight) => ({ chosenFlight })
);
const agencyRetriever = createSelector(retrieveAgency, (agency) => ({
  agency,
}));

interface ChosenFlightProps {
  onAdd: (item: CartItem) => void;
}

export default function ChosenFlight(props: ChosenFlightProps) {
  const { onAdd } = props;
  const { flightId } = useParams<{ flightId: string }>();
  const { setAgency, setChosenFlight } = actionDispatch(useDispatch());
  const { chosenFlight } = useSelector(chosenFlightRetriever);
  const { agency } = useSelector(agencyRetriever);

  useEffect(() => {
    setChosenFlight(null);
    const flight = new FlightService();
    flight
      .getFlight(flightId)
      .then((data) => setChosenFlight(data))
      .catch((err) => console.log(err));

    const member = new MemberService();
    member
      .getAgency()
      .then((data) => setAgency(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flightId]);

  if (!chosenFlight) return <Box className={"no-data"}>Loading flight...</Box>;
  const soldOut = chosenFlight.flightLeftSeats === 0;

  return (
    <div className={"chosen-product"}>
      <Box className={"title"}>Flight Detail</Box>
      <Container className={"product-container"}>
        <Stack className={"chosen-product-slider"}>
          <Swiper
            loop={chosenFlight.flightImages.length > 1}
            spaceBetween={10}
            navigation={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="swiper-area"
          >
            {chosenFlight.flightImages.map((ele: string, index: number) => {
              const imagePath = `${serverApi}/${ele}`;
              return (
                <SwiperSlide key={index}>
                  <img className="slider-image" src={imagePath} alt="" />
                </SwiperSlide>
              );
            })}
          </Swiper>
        </Stack>
        <Stack className={"chosen-product-info"}>
          <Box className={"info-box"}>
            <strong className={"product-name"}>
              {chosenFlight.flightFrom} → {chosenFlight.flightTo}
            </strong>
            <span className={"resto-name"}>
              {chosenFlight.flightAirline} · {chosenFlight.flightNumber} ·{" "}
              {chosenFlight.flightClass}
            </span>
            <span className={"resto-name"}>
              Sold by {agency?.memberNick ?? "Flyra"} {agency?.memberPhone ?? ""}
            </span>

            <Box className={"time-box"}>
              <div>
                <FlightTakeoffIcon />
                <strong>{formatTime(chosenFlight.departureAt)}</strong>
                <span>{formatDate(chosenFlight.departureAt)}</span>
                <span>{chosenFlight.flightFrom}</span>
              </div>
              <div className={"duration"}>
                {formatDuration(chosenFlight.departureAt, chosenFlight.arrivalAt)}
              </div>
              <div>
                <FlightLandIcon />
                <strong>{formatTime(chosenFlight.arrivalAt)}</strong>
                <span>{formatDate(chosenFlight.arrivalAt)}</span>
                <span>{chosenFlight.flightTo}</span>
              </div>
            </Box>

            <Box className={"rating-box"}>
              <div className={"product-view"}>
                <LuggageIcon sx={{ mr: "6px" }} />
                <span>{chosenFlight.flightBaggage} kg</span>
              </div>
              <div className={"product-view"}>
                <AirlineSeatReclineNormalIcon sx={{ mr: "6px" }} />
                <span>{soldOut ? "Sold out" : `${chosenFlight.flightLeftSeats} seats left`}</span>
              </div>
              <div className={"product-view"}>
                <RemoveRedEyeIcon sx={{ mr: "6px" }} />
                <span>{chosenFlight.flightViews}</span>
              </div>
            </Box>
            <p className={"product-desc"}>
              {chosenFlight.flightDesc ? chosenFlight.flightDesc : "No description"}
            </p>
            <Divider height="1" width="100%" bg="#d9d9d9" />
            <div className={"product-price"}>
              <span>Price for 1 person:</span>
              <span>${chosenFlight.flightPrice}</span>
            </div>
            <p className={"time-note"}>All times are Korea time (KST).</p>
            <div className={"button-box"}>
              <Button
                variant="contained"
                color="secondary"
                disabled={soldOut}
                onClick={(e) => {
                  onAdd(toCartItem(chosenFlight));
                  e.stopPropagation();
                }}
              >
                Add To Basket
              </Button>
            </div>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}
