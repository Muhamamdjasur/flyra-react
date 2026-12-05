import React from "react";
import { Box, Button, Container, Stack } from "@mui/material";
import NavMenu, { NavbarProps } from "./NavMenu";
import FlightSearchForm from "../search/FlightSearchForm";
import { useGlobals } from "../../hooks/useGlobal";

export default function HomeNavbar(props: NavbarProps) {
  const { setSignupOpen } = props;
  const { authMember } = useGlobals();

  return (
    <div className="home-navbar">
      <Container className="navbar-container">
        <NavMenu {...props} />
        <Stack className={"header-frame"}>
          <Stack className={"detail"}>
            <Box className={"head-main-txt"}>Fly your way</Box>
            <Box className={"wel-txt"}>
              Find the best flights from Korea and Central Asia
            </Box>
            <Box className={"service-txt"}>Easy booking · 24 hours support</Box>
            <Box className={"signup"}>
              {!authMember ? (
                <Button
                  variant={"contained"}
                  className={"signup-button"}
                  onClick={() => setSignupOpen(true)}
                >
                  SIGN UP
                </Button>
              ) : null}
            </Box>
          </Stack>
          <Box className={"logo-frame"}>
            <span className={"hero-plane"}>✈</span>
          </Box>
        </Stack>
        <FlightSearchForm />
      </Container>
    </div>
  );
}
