import React from "react";
import { Box, Container, Stack } from "@mui/material";
import Card from "@mui/joy/Card";
import CardCover from "@mui/joy/CardCover";
import CardContent from "@mui/joy/CardContent";
import CardOverflow from "@mui/joy/CardOverflow";
import Typography from "@mui/joy/Typography";
import { CssVarsProvider } from "@mui/joy/styles";
import VisibilityIcon from "@mui/icons-material/Visibility";
import FlightIcon from "@mui/icons-material/Flight";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { useHistory } from "react-router-dom";
import { retrievePopularFlights } from "./selector";
import { Flight } from "../../../lib/types/flight";
import { serverApi } from "../../../lib/config";
import { formatDate } from "../../../lib/time";

/** REDUX SLICE & SELECTOR **/
const popularFlightsRetriever = createSelector(
  retrievePopularFlights,
  (popularFlights) => ({ popularFlights })
);

export default function PopularFlights() {
  const { popularFlights } = useSelector(popularFlightsRetriever);
  const history = useHistory();

  return (
    <div className="popular-flights-frame">
      <Container>
        <Stack className="popular-section">
          <Box className="category-title">Popular Flights</Box>

          <Stack className="cards-frame">
            {popularFlights.length !== 0 ? (
              popularFlights.map((flight: Flight) => {
                const imagePath = `${serverApi}/${flight.flightImages[0]}`;
                return (
                  <CssVarsProvider key={flight._id}>
                    <Card
                      className="card"
                      onClick={() => history.push(`/flights/${flight._id}`)}
                    >
                      <CardCover>
                        <img src={imagePath} alt="" />
                      </CardCover>
                      <CardCover className="card-cover" />
                      <CardContent sx={{ justifyContent: "flex-end" }}>
                        <Stack flexDirection={"row"} justifyContent={"space-between"}>
                          <Typography level="h2" fontSize={"lg"} textColor={"#fff"} mb={1}>
                            {flight.flightFrom}
                            <FlightIcon sx={{ fontSize: 18, mx: "6px", transform: "rotate(90deg)" }} />
                            {flight.flightTo}
                          </Typography>
                          <Typography
                            sx={{ color: "neutral.300", alignItems: "center", display: "flex" }}
                          >
                            {flight.flightViews}
                            <VisibilityIcon sx={{ fontSize: 22, ml: "5px" }} />
                          </Typography>
                        </Stack>
                      </CardContent>
                      <CardOverflow
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          py: 1.5,
                          px: "var(--Card-padding)",
                          borderTop: "1px solid",
                          height: "60px",
                        }}
                      >
                        <Typography textColor="neutral.300">
                          {formatDate(flight.departureAt)}
                        </Typography>
                        <Typography textColor="#fff" fontWeight="lg">
                          ${flight.flightPrice}
                        </Typography>
                      </CardOverflow>
                    </Card>
                  </CssVarsProvider>
                );
              })
            ) : (
              <Box className="no-data">Popular flights are not available!</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
