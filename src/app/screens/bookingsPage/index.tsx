import React, { SyntheticEvent, useEffect, useState } from "react";
import { Box, Container, Stack } from "@mui/material";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import { TabContext } from "@mui/lab";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { Redirect } from "react-router-dom";
import PausedBookings from "./PausedBookings";
import ProcessBookings from "./ProcessBookings";
import FinishedBookings from "./FinishedBookings";
import { setFinishedBookings, setPausedBookings, setProcessBookings } from "./slice";
import { Booking, BookingInquiry } from "../../../lib/types/booking";
import { BookingStatus } from "../../../lib/enums/booking.enum";
import BookingService from "../../services/BookingService";
import { useGlobals } from "../../hooks/useGlobal";
import { serverApi } from "../../../lib/config";
import "../../../css/bookings.css";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPausedBookings: (data: Booking[]) => dispatch(setPausedBookings(data)),
  setProcessBookings: (data: Booking[]) => dispatch(setProcessBookings(data)),
  setFinishedBookings: (data: Booking[]) => dispatch(setFinishedBookings(data)),
});

export default function BookingsPage() {
  const { setPausedBookings, setProcessBookings, setFinishedBookings } =
    actionDispatch(useDispatch());
  const { bookingBuilder, authMember } = useGlobals();
  const [value, setValue] = useState("1");
  const [bookingInquiry] = useState<Omit<BookingInquiry, "bookingStatus">>({
    page: 1,
    limit: 20,
  });

  useEffect(() => {
    if (!authMember) return;
    const booking = new BookingService();

    booking
      .getMyBookings({ ...bookingInquiry, bookingStatus: BookingStatus.PAUSE })
      .then((data) => setPausedBookings(data))
      .catch((err) => console.log(err));

    booking
      .getMyBookings({ ...bookingInquiry, bookingStatus: BookingStatus.PROCESS })
      .then((data) => setProcessBookings(data))
      .catch((err) => console.log(err));

    booking
      .getMyBookings({ ...bookingInquiry, bookingStatus: BookingStatus.FINISH })
      .then((data) => setFinishedBookings(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookingInquiry, bookingBuilder]);

  /** HANDLERS **/
  const handleChange = (e: SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  if (!authMember) return <Redirect to="/" />;

  return (
    <div className="order-page">
      <Container className="order-container">
        <Stack direction="row" spacing={4}>
          {/* LEFT SIDE */}
          <Stack className="order-left">
            <TabContext value={value}>
              <Box className="order-nav-frame">
                <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                  <Tabs value={value} onChange={handleChange} className="table_list">
                    <Tab label="UNPAID" value="1" />
                    <Tab label="PAID" value="2" />
                    <Tab label="COMPLETED" value="3" />
                  </Tabs>
                </Box>
              </Box>
              <Stack className="order-main-content">
                <PausedBookings setValue={setValue} />
                <ProcessBookings setValue={setValue} />
                <FinishedBookings />
              </Stack>
            </TabContext>
          </Stack>

          {/* RIGHT SIDE */}
          <Stack className="order-right">
            <Box className="order-info-box">
              <Box className="member-box">
                <div className="order-user-img">
                  <img
                    src={
                      authMember.memberImage
                        ? `${serverApi}/${authMember.memberImage}`
                        : "/icons/default-user.svg"
                    }
                    className="order-user-avatar"
                    alt=""
                  />
                  <div className="order-user-icon-box">
                    <img src="/icons/user-badge.svg" className="order-user-prof-img" alt="" />
                  </div>
                </div>
              </Box>
              <span className="order-user-name">{authMember.memberNick}</span>
              <span className="order-user-prof">{authMember.memberPoints} points</span>
              <Box className="liner"></Box>
              <Box className="order-user-adress">
                <LocationOnIcon />
                <span>{authMember.memberAddress || "no address"}</span>
              </Box>
            </Box>

            {/* PAYMENT (demo only: nothing is sent) */}
            <Box className="payment-box">
              <Box className="payment-title">
                <CreditCardIcon /> Demo payment
              </Box>
              <input type="text" placeholder="Card number" disabled />
              <div className="payment-row">
                <input type="text" placeholder="MM / YY" disabled />
                <input type="text" placeholder="CVV" disabled />
              </div>
              <input type="text" placeholder="Card holder" disabled />
              <p className="payment-note">
                This is a study project: "Payment" only changes the booking status.
              </p>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
