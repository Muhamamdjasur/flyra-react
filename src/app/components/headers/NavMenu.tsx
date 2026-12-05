import React from "react";
import { Box, Button, ListItemIcon, Menu, MenuItem, Stack } from "@mui/material";
import { Logout } from "@mui/icons-material";
import { NavLink } from "react-router-dom";
import Basket from "./Basket";
import { CartItem } from "../../../lib/types/search";
import { serverApi } from "../../../lib/config";
import { useGlobals } from "../../hooks/useGlobal";

export interface NavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void;
  anchorEl: HTMLElement | null;
  handleCloseLogout: () => void;
  handleLogoutRequest: () => void;
}

export default function NavMenu(props: NavbarProps) {
  const {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
    setLoginOpen,
    handleLogoutClick,
    anchorEl,
    handleCloseLogout,
    handleLogoutRequest,
  } = props;
  const { authMember } = useGlobals();

  return (
    <Stack className="menu">
      <Box>
        <NavLink to="/" className={"brand"}>
          <img className="brand-logo" src="/icons/flyra.svg" alt="Flyra" />
          <span>Flyra</span>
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
        <Basket
          cartItems={cartItems}
          onAdd={onAdd}
          onRemove={onRemove}
          onDelete={onDelete}
          onDeleteAll={onDeleteAll}
        />
        {!authMember ? (
          <Box>
            <Button
              variant="contained"
              color="secondary"
              className="login-button"
              onClick={() => setLoginOpen(true)}
            >
              Login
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
            aria-haspopup={"true"}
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
