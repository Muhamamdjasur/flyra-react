import React from "react";
import { Box, Button, Container, Stack } from "@mui/material";
import FlightIcon from "@mui/icons-material/Flight";
import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";
import LuggageOutlinedIcon from "@mui/icons-material/LuggageOutlined";
import { useHistory } from "react-router-dom";
import NavMenu, { NavbarProps } from "./NavMenu";
import FlightSearchForm from "../search/FlightSearchForm";
import { useGlobals } from "../../hooks/useGlobal";

export default function HomeNavbar(props: NavbarProps) {
  const { setSignupOpen } = props;
  const { authMember } = useGlobals();
  const history = useHistory();

  return (
    <div className="home-navbar">
      <Container className="navbar-container">
        <NavMenu {...props} />
        <Stack className={"header-frame"}>
          <Box className={"hero-bg-text"}>Flyra</Box>
          <Stack className={"hero-icons"}>
            <button onClick={() => history.push("/flights")} aria-label="flights">
              <FlightIcon />
            </button>
            <button onClick={() => history.push(authMember ? "/bookings" : "/help")} aria-label="bookings">
              <ConfirmationNumberOutlinedIcon />
            </button>
            <button onClick={() => history.push("/help")} aria-label="help">
              <LuggageOutlinedIcon />
            </button>
          </Stack>
          <Stack className={"detail"}>
            <Box className={"head-light-txt"}>Fly your way to</Box>
            <Box className={"head-main-txt"}>New Horizons</Box>
            <Box className={"wel-txt"}>Find and book flights from Korea and Central Asia.</Box>
            {!authMember ? (
              <Button
                variant={"contained"}
                color={"primary"}
                className={"signup-button"}
                onClick={() => setSignupOpen(true)}
              >
                Create account
              </Button>
            ) : null}
          </Stack>
          <img className={"hero-plane"} src={"/img/plane.svg"} alt="" />
        </Stack>
        <FlightSearchForm />
      </Container>
    </div>
  );
}
