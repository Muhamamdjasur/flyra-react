import React from "react";
import { Box, Container, Stack } from "@mui/material";
import NavMenu, { NavbarProps } from "./NavMenu";
import FlightSearchForm from "../search/FlightSearchForm";

/** free photos from Unsplash (Unsplash License) **/
const SKY_PHOTO =
  "https://images.unsplash.com/photo-1646318714703-1421fb0ae2cc?auto=format&fit=crop&w=1920&q=75";
const CARD_PHOTO =
  "https://images.unsplash.com/photo-1768442653999-f43ed88dbbc1?auto=format&fit=crop&w=480&q=70";

export default function HomeNavbar(props: NavbarProps) {
  return (
    <div
      className="home-navbar"
      style={{ backgroundImage: `url(${SKY_PHOTO})` }}
    >
      <Container className="navbar-container">
        <NavMenu {...props} />

        <Stack className={"header-frame"}>
          <Box className={"hero-card"}>
            <p>
              Find the best deals on domestic and international flights in just
              a few clicks.
            </p>
            <img src={CARD_PHOTO} alt="" />
          </Box>
          <Box className={"head-main-txt"}>
            Book Flights Anytime,
            <br />
            Anywhere – Fast, Easy
          </Box>
          <img className={"hero-plane"} src={"/img/plane.svg"} alt="" />
        </Stack>

        <FlightSearchForm />
      </Container>
    </div>
  );
}
