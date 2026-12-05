import React from "react";
import { Box, Button, Container } from "@mui/material";
import { useHistory } from "react-router-dom";

export default function Advertisement() {
  const history = useHistory();

  return (
    <div className="ads-frame">
      <Container className="ads-content">
        <Box className="ads-title">Book early, fly cheaper</Box>
        <Box className="ads-text">
          No service fee for bookings over $100. Collect a point for every paid booking.
        </Box>
        <Button
          variant="contained"
          className="ads-button"
          onClick={() => history.push("/flights?order=flightPrice")}
        >
          See cheapest flights
        </Button>
      </Container>
    </div>
  );
}
