import React from "react";
import Card from "@mui/joy/Card";
import { CssVarsProvider, Typography } from "@mui/joy";
import { Box, Container, Stack } from "@mui/material";
import CardOverflow from "@mui/joy/CardOverflow";
import AspectRatio from "@mui/joy/AspectRatio";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveTopUsers } from "./selector";
import { serverApi } from "../../../lib/config";
import { Member } from "../../../lib/types/member";

/** REDUX SLICE & SELECTOR **/
const topUsersRetriever = createSelector(retrieveTopUsers, (topUsers) => ({
  topUsers,
}));

export default function ActiveUsers() {
  const { topUsers } = useSelector(topUsersRetriever);

  return (
    <div className={"active-users-frame"}>
      <Container>
        <Stack className="main">
          <Box className="category-title">Top Travelers</Box>

          <Stack className="cards-frame">
            <CssVarsProvider>
              {topUsers.length === 0 ? (
                <Box className="no-data">No Active Travelers!</Box>
              ) : (
                topUsers.map((member: Member) => {
                  const imagePath = member.memberImage
                    ? `${serverApi}/${member.memberImage}`
                    : "/icons/default-user.svg";
                  return (
                    <Card key={member._id} variant="outlined" className="user-card">
                      <CardOverflow>
                        <AspectRatio ratio={1}>
                          <img
                            src={imagePath}
                            alt={member.memberNick}
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = "/icons/default-user.svg";
                            }}
                          />
                        </AspectRatio>
                      </CardOverflow>
                      <Typography className="user-name">{member.memberNick}</Typography>
                      <Typography className="user-points">
                        {member.memberPoints} trips
                      </Typography>
                    </Card>
                  );
                })
              )}
            </CssVarsProvider>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
