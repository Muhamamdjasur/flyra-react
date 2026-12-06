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

export default function NavMenu(props: NavbarProps) {
  const {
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
        <Box className={"hover-line"}>
          <NavLink exact to="/" activeClassName={"underline"}>
            Home
          </NavLink>
        </Box>
        <Box className={"hover-line"}>
          <NavLink to="/flights" activeClassName={"underline"}>
            Flights
          </NavLink>
        </Box>
        {authMember ? (
          <Box className={"hover-line"}>
            <NavLink to="/bookings" activeClassName={"underline"}>
              Bookings
            </NavLink>
          </Box>
        ) : null}
        {authMember ? (
          <Box className={"hover-line"}>
            <NavLink to="/member-page" activeClassName={"underline"}>
              My Page
            </NavLink>
          </Box>
        ) : null}
        <Box className={"hover-line"}>
          <NavLink to="/help" activeClassName={"underline"}>
            Help
          </NavLink>
        </Box>
        {authMember ? (
          <Box className={"hover-line"}>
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
          </Box>
        ) : null}
        {!authMember ? (
          <Box>
            <Button
              variant="contained"
              color="secondary"
              className="login-button"
              onClick={() => setLoginOpen(true)}
            >
              Sign In
            </Button>
          </Box>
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
