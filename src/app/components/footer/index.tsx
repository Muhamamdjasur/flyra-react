import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { useGlobals } from "../../hooks/useGlobal";

const Footers = styled.div`
  width: 100%;
  display: flex;
  padding: 70px 0 30px;
  background: #0b2a4a;
`;

export default function Footer() {
  const { authMember } = useGlobals();

  return (
    <Footers>
      <Container>
        <Stack className={"footer-main"}>
          <Stack className={"footer-brand"}>
            <Box className={"brand"}>
              <img width={"44px"} src={"/icons/flyra.svg"} alt="Flyra" />
              <span>Flyra</span>
            </Box>
            <Box className={"foot-desc-txt"}>
              Flyra helps you find and book flights between Korea and Central
              Asia in a few clicks. Fly your way.
            </Box>
            <Box className="sns-context">
              <img src={"/icons/facebook.svg"} alt="facebook" />
              <img src={"/icons/twitter.svg"} alt="twitter" />
              <img src={"/icons/instagram.svg"} alt="instagram" />
              <img src={"/icons/youtube.svg"} alt="youtube" />
            </Box>
          </Stack>
          <Stack flexDirection={"row"} className={"footer-links"}>
            <Box>
              <Box className={"foot-category-title"}>Sections</Box>
              <Box className={"foot-category-link"}>
                <Link to="/">Home</Link>
                <Link to="/flights">Flights</Link>
                {authMember && <Link to="/bookings">Bookings</Link>}
                <Link to="/help">Help</Link>
              </Box>
            </Box>
            <Box>
              <Box className={"foot-category-title"}>Find us</Box>
              <Box className={"foot-category-link"}>
                <Box className={"find-us"}>
                  <span>L.</span>
                  <div>Seoul, South Korea</div>
                </Box>
                <Box className={"find-us"}>
                  <span>P.</span>
                  <div>+82 10 0000 0000</div>
                </Box>
                <Box className={"find-us"}>
                  <span>E.</span>
                  <div>support@flyra.example</div>
                </Box>
                <Box className={"find-us"}>
                  <span>H.</span>
                  <div>24 hours support</div>
                </Box>
              </Box>
            </Box>
          </Stack>
        </Stack>
        <Stack className={"footer-line"}></Stack>
        <Stack className={"copyright-txt"}>
          © {new Date().getFullYear()} Flyra. All rights reserved.
        </Stack>
      </Container>
    </Footers>
  );
}
