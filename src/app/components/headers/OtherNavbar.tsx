import React from "react";
import { Container } from "@mui/material";
import NavMenu, { NavbarProps } from "./NavMenu";

export default function OtherNavbar(props: NavbarProps) {
  return (
    <div className="other-navbar">
      <Container className="navbar-container">
        <NavMenu {...props} />
      </Container>
    </div>
  );
}
