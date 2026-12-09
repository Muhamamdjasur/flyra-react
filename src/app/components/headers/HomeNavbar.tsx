import React from "react";
import { Box, Container, Stack } from "@mui/material";
import NavMenu, { NavbarProps } from "./NavMenu";
import FlightSearchForm from "../search/FlightSearchForm";

/** free photos from Unsplash (Unsplash License) **/
const SKY_PHOTO =
  "https://images.unsplash.com/photo-1646318714703-1421fb0ae2cc?auto=format&fit=crop&w=1920&q=75";
/** a real Airbus A330 photo with a transparent background
 * (Nevit Dilmen, Wikimedia Commons, CC BY-SA 3.0) **/
const PLANE_PHOTO =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/THY_9983_Nevit_transparent.png/1920px-THY_9983_Nevit_transparent.png";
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
          <img
            className={"hero-plane"}
            src={PLANE_PHOTO}
            alt="Airbus A330 in flight"
          />
          <a
            className={"photo-credit"}
            href="https://commons.wikimedia.org/wiki/File:THY_9983_Nevit_transparent.png"
            target="_blank"
            rel="noreferrer"
          >
            Plane photo: Nevit Dilmen, CC BY-SA 3.0
          </a>
        </Stack>

        <FlightSearchForm />
      </Container>
    </div>
  );
}
