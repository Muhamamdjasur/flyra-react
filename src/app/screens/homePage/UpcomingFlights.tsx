import React from "react";
import { Box, Container, Stack } from "@mui/material";
import AspectRatio from "@mui/joy/AspectRatio";
import Card from "@mui/joy/Card";
import CardOverflow from "@mui/joy/CardOverflow";
import Typography from "@mui/joy/Typography";
import { CssVarsProvider } from "@mui/joy/styles";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { useHistory } from "react-router-dom";
import Divider from "../../components/divider";
import { retrieveUpcomingFlights } from "./selector";
import { Flight } from "../../../lib/types/flight";
import { serverApi } from "../../../lib/config";
import { formatDate, formatTime } from "../../../lib/time";

/** REDUX SLICE & SELECTOR **/
const upcomingFlightsRetriever = createSelector(
  retrieveUpcomingFlights,
  (upcomingFlights) => ({ upcomingFlights })
);

export default function UpcomingFlights() {
  const { upcomingFlights } = useSelector(upcomingFlightsRetriever);
  const history = useHistory();

  return (
    <div className="upcoming-flights-frame">
      <Container>
        <Stack className="main">
          <Box className="category-title">Departing Soon</Box>
          <Stack className="cards-frame">
            <CssVarsProvider>
              {upcomingFlights.length !== 0 ? (
                upcomingFlights.map((flight: Flight) => {
                  const imagePath = `${serverApi}/${flight.flightImages[0]}`;
                  return (
                    <Card
                      key={flight._id}
                      variant="outlined"
                      className="card"
                      onClick={() => history.push(`/flights/${flight._id}`)}
                    >
                      <CardOverflow>
                        <div className="flight-badge">{flight.flightClass}</div>
                        <AspectRatio ratio="4/3">
                          <img src={imagePath} alt="" />
                        </AspectRatio>
                      </CardOverflow>

                      <CardOverflow variant="soft" className="flight-detail">
                        <Stack className="info">
                          <Stack flexDirection={"row"} alignItems={"center"}>
                            <Typography className={"title"}>
                              {flight.flightFrom} → {flight.flightTo}
                            </Typography>
                            <Divider width="2" height="24" bg="#d9d9d9" />
                            <Typography className={"price"}>${flight.flightPrice}</Typography>
                          </Stack>
                          <Stack flexDirection={"row"} justifyContent={"space-between"}>
                            <Typography className={"time"}>
                              {formatDate(flight.departureAt)}, {formatTime(flight.departureAt)}
                            </Typography>
                            <Typography className={"views"}>
                              {flight.flightViews}
                              <VisibilityIcon sx={{ fontSize: 20, ml: "5px" }} />
                            </Typography>
                          </Stack>
                        </Stack>
                      </CardOverflow>
                    </Card>
                  );
                })
              ) : (
                <Box className="no-data">Upcoming flights are not available!</Box>
              )}
            </CssVarsProvider>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
