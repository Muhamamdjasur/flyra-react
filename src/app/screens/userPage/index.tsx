import React from "react";
import { Box, Container, Stack } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { Redirect } from "react-router-dom";
import { Settings } from "./Settings";
import { serverApi } from "../../../lib/config";
import { useGlobals } from "../../hooks/useGlobal";
import "../../../css/userPage.css";
import "../../../css/bookings.css";

export default function UserPage() {
  const { authMember } = useGlobals();

  if (!authMember) return <Redirect to="/" />;

  return (
    <div className={"user-page"}>
      <Container>
        <Stack className={"my-page-frame"}>
          <Stack className={"my-page-left"}>
            <Box className={"menu-name"}>Modify Member Details</Box>
            <Box className={"menu-content"}>
              <Settings />
            </Box>
          </Stack>

          <Stack className={"my-page-right"}>
            <Box className={"order-info-box"}>
              <div className={"order-user-img"}>
                <img
                  src={
                    authMember.memberImage
                      ? `${serverApi}/${authMember.memberImage}`
                      : "/icons/default-user.svg"
                  }
                  className={"order-user-avatar"}
                  alt=""
                />
                <div className={"order-user-icon-box"}>
                  <img src={"/icons/user-badge.svg"} alt="" />
                </div>
              </div>
              <span className={"order-user-name"}>{authMember.memberNick}</span>
              <span className={"order-user-prof"}>
                {authMember.memberType} · {authMember.memberPoints} points
              </span>
              <span className={"order-user-address"}>
                {authMember.memberAddress ? authMember.memberAddress : "no address"}
              </span>
              <Box className={"user-media-box"}>
                <FacebookIcon />
                <InstagramIcon />
                <TelegramIcon />
                <YouTubeIcon />
              </Box>
              <p className={"user-desc"}>
                {authMember.memberDesc ? authMember.memberDesc : "no description"}
              </p>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
