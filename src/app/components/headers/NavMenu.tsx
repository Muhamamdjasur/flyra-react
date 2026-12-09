import React from "react";
import {
  Box,
  Button,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
} from "@mui/material";
import { Logout } from "@mui/icons-material";
import { NavLink } from "react-router-dom";
import Badge from "@mui/material/Badge";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { serverApi } from "../../../lib/config";
import { useGlobals } from "../../hooks/useGlobal";

export interface NavbarProps {
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void;
  anchorEl: HTMLElement | null;
  handleCloseLogout: () => void;
  handleLogoutRequest: () => void;
}

/** brand | page links | saved, sign in / sign up or avatar **/
export default function NavMenu(props: NavbarProps) {
  const {
    setSignupOpen,
    setLoginOpen,
    handleLogoutClick,
    anchorEl,
    handleCloseLogout,
    handleLogoutRequest,
  } = props;
  const { authMember, likedIds } = useGlobals();

  return (
    <Stack className="menu">
      <Box>
        <NavLink to="/" className={"brand"}>
          <span>Flyra</span>
          <span className="brand-dot">.</span>
        </NavLink>
      </Box>

      <Stack className="links">
        <NavLink exact to="/" activeClassName={"underline"}>
          Home
        </NavLink>
        <NavLink to="/flights" activeClassName={"underline"}>
          Flights
        </NavLink>
        {authMember ? (
          <NavLink to="/bookings" activeClassName={"underline"}>
            Bookings
          </NavLink>
        ) : null}
        {authMember ? (
          <NavLink to="/member-page" activeClassName={"underline"}>
            My Page
          </NavLink>
        ) : null}
        <NavLink to="/help" activeClassName={"underline"}>
          Help
        </NavLink>
      </Stack>

      <Stack className="actions">
        {authMember ? (
          <NavLink
            to="/saved"
            className={"saved-link"}
            activeClassName={"underline"}
            aria-label="saved flights"
          >
            <Badge badgeContent={likedIds.length} color="secondary">
              <FavoriteBorderIcon />
            </Badge>
          </NavLink>
        ) : null}
        {!authMember ? (
          <>
            <Button
              className="signin-button"
              onClick={() => setLoginOpen(true)}
            >
              Sign In
            </Button>
            <Button
              variant="contained"
              color="secondary"
              className="login-button"
              onClick={() => setSignupOpen(true)}
            >
              Sign Up
            </Button>
          </>
        ) : (
          <img
            className="user-avatar"
            src={
              authMember?.memberImage
                ? `${serverApi}/${authMember?.memberImage}`
                : "/icons/default-user.svg"
            }
            alt="me"
            onClick={handleLogoutClick}
          />
        )}

        <Menu
          anchorEl={anchorEl}
          id="account-menu"
          open={Boolean(anchorEl)}
          onClose={handleCloseLogout}
          onClick={handleCloseLogout}
          PaperProps={{
            elevation: 0,
            sx: {
              overflow: "visible",
              filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
              mt: 1.5,
            },
          }}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          <MenuItem onClick={handleLogoutRequest}>
            <ListItemIcon>
              <Logout fontSize="small" color="secondary" />
            </ListItemIcon>
            Logout
          </MenuItem>
        </Menu>
      </Stack>
    </Stack>
  );
}
