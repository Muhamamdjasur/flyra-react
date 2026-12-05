import React from "react";
import { Box, Container, Stack } from "@mui/material";
import Divider from "../../components/divider";

export default function Statistics() {
  return (
    <div className="static-frame">
      <Container>
        <Stack className="info">
          <Stack className="static-box">
            <Box className="static-num">20+</Box>
            <Box className="static-text">Airlines</Box>
          </Stack>

          <Divider height="64" width="2" bg="#7fc1ff" />

          <Stack className="static-box">
            <Box className="static-num">50+</Box>
            <Box className="static-text">Routes</Box>
          </Stack>

          <Divider height="64" width="2" bg="#7fc1ff" />

          <Stack className="static-box">
            <Box className="static-num">24/7</Box>
            <Box className="static-text">Support</Box>
          </Stack>

          <Divider height="64" width="2" bg="#7fc1ff" />

          <Stack className="static-box">
            <Box className="static-num">1000+</Box>
            <Box className="static-text">Travelers</Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
