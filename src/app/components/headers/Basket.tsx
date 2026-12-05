import React from "react";
import { Box, Button, Stack } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import CancelIcon from "@mui/icons-material/Cancel";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import { useHistory } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";
import {
  FREE_FEE_AMOUNT,
  MAX_TICKETS,
  Messages,
  SERVICE_FEE,
  serverApi,
} from "../../../lib/config";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import { formatDate, formatTime } from "../../../lib/time";
import { useGlobals } from "../../hooks/useGlobal";
import BookingService from "../../services/BookingService";

interface BasketProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
}

export default function Basket(props: BasketProps) {
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = props;
  const { authMember, setBookingBuilder } = useGlobals();
  const history = useHistory();
  const itemPrice: number = cartItems.reduce(
    (a: number, c: CartItem) => a + c.quantity * c.price,
    0
  );
  const serviceFee: number = itemPrice < FREE_FEE_AMOUNT ? SERVICE_FEE : 0;
  const totalPrice = itemPrice + serviceFee;
  const ticketCount = cartItems.reduce((a: number, c: CartItem) => a + c.quantity, 0);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  /** HANDLERS **/
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const proceedBookingHandler = async () => {
    try {
      handleClose();
      if (!authMember) throw new Error(Messages.error2);

      const booking = new BookingService();
      await booking.createBooking(cartItems);

      onDeleteAll();
      await sweetTopSmallSuccessAlert("Booked! Please pay to confirm.", 1500);

      // REFRESH VIA CONTEXT
      setBookingBuilder(new Date());
      history.push("/bookings");
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <Box className={"hover-line"}>
      <IconButton aria-label="cart" onClick={handleClick}>
        <Badge badgeContent={ticketCount} color="secondary">
          <img src={"/icons/shopping-cart.svg"} alt="cart" className={"cart-icon"} />
        </Badge>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          elevation: 0,
          sx: {
            overflow: "visible",
            filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
            mt: 1.5,
            "&:before": {
              content: '""',
              display: "block",
              position: "absolute",
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: "background.paper",
              transform: "translateY(-50%) rotate(45deg)",
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <Stack className={"basket-frame"}>
          <Box className={"all-check-box"}>
            {cartItems.length === 0 ? (
              <div>No flights selected!</div>
            ) : (
              <Stack flexDirection={"row"} alignItems={"center"}>
                <div>Selected flights:</div>
                <DeleteForeverIcon
                  sx={{ ml: "5px", cursor: "pointer" }}
                  color={"primary"}
                  onClick={() => onDeleteAll()}
                />
              </Stack>
            )}
          </Box>

          <Box className={"orders-main-wrapper"}>
            <Box className={"orders-wrapper"}>
              {cartItems.map((item: CartItem) => {
                const imagePath = `${serverApi}/${item.image}`;
                return (
                  <Box className={"basket-info-box"} key={item._id}>
                    <div className={"cancel-btn"}>
                      <CancelIcon color={"primary"} onClick={() => onDelete(item)} />
                    </div>
                    <img src={imagePath} className={"product-img"} alt="" />
                    <Box className={"basket-flight"}>
                      <span className={"product-name"}>{item.name}</span>
                      <span className={"basket-time"}>
                        {formatDate(item.departureAt)}, {formatTime(item.departureAt)}
                      </span>
                    </Box>
                    <p className={"product-price"}>
                      ${item.price} x {item.quantity}
                    </p>
                    <div className="col-2">
                      <button onClick={() => onRemove(item)} className="remove">
                        -
                      </button>{" "}
                      <button
                        onClick={() => onAdd(item)}
                        className="add"
                        disabled={item.quantity >= MAX_TICKETS}
                      >
                        +
                      </button>
                    </div>
                  </Box>
                );
              })}
            </Box>
          </Box>
          {cartItems.length !== 0 ? (
            <Box className={"basket-order"}>
              <span className={"price"}>
                Total: ${totalPrice} ({itemPrice} + {serviceFee} fee)
              </span>
              <Button
                onClick={proceedBookingHandler}
                startIcon={<FlightTakeoffIcon />}
                variant={"contained"}
                color={"secondary"}
              >
                Book
              </Button>
            </Box>
          ) : null}
        </Stack>
      </Menu>
    </Box>
  );
}
