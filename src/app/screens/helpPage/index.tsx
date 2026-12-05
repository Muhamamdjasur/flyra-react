import React from "react";
import { Box, Container, Stack, Tabs } from "@mui/material";
import Typography from "@mui/material/Typography";
import Tab from "@mui/material/Tab";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";
import { TabContext, TabPanel } from "@mui/lab";
import { faq } from "../../../lib/data/faq";
import { terms } from "../../../lib/data/terms";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import "../../../css/help.css";

export default function HelpPage() {
  const [value, setValue] = React.useState("1");

  /** HANDLERS **/
  const handleChange = (e: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  const sendHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    sweetTopSmallSuccessAlert("Message sent!", 1200).then();
  };

  return (
    <div className={"help-page"}>
      <Container className={"help-container"}>
        <TabContext value={value}>
          <Box className={"help-menu"}>
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs value={value} onChange={handleChange} className={"table_list"}>
                <Tab label="TERMS" value={"1"} />
                <Tab label="FAQ" value={"2"} />
                <Tab label="CONTACT" value={"3"} />
              </Tabs>
            </Box>
          </Box>
          <Stack className={"help-main-content"}>
            <TabPanel value={"1"}>
              <Stack className={"rules-box"}>
                <Box className={"rules-frame"}>
                  {terms.map((value, number) => {
                    return <p key={number}>{value}</p>;
                  })}
                </Box>
              </Stack>
            </TabPanel>
            <TabPanel value={"2"}>
              <Stack className={"accordion-menu"}>
                {faq.map((value, number) => {
                  return (
                    <Accordion key={number}>
                      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography>{value.question}</Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Typography>{value.answer}</Typography>
                      </AccordionDetails>
                    </Accordion>
                  );
                })}
              </Stack>
            </TabPanel>
            <TabPanel value={"3"}>
              <Stack className={"admin-letter-box"}>
                <Box className={"admin-letter-frame"}>
                  <span>Contact us!</span>
                  <p>Fill out the form below to send a message!</p>
                </Box>
                <form onSubmit={sendHandler} className={"admin-letter-frame"}>
                  <div className={"admin-input-box"}>
                    <label>Your name</label>
                    <input type={"text"} placeholder={"Type your name here"} required />
                  </div>
                  <div className={"admin-input-box"}>
                    <label>Your email</label>
                    <input type={"email"} placeholder={"Type your email here"} required />
                  </div>
                  <div className={"admin-input-box"}>
                    <label>Message</label>
                    <textarea placeholder={"Your message"} required></textarea>
                  </div>
                  <Box display={"flex"} justifyContent={"flex-end"} sx={{ mt: "30px" }}>
                    <Button type={"submit"} variant="contained" color="secondary">
                      Send
                    </Button>
                  </Box>
                </form>
              </Stack>
            </TabPanel>
          </Stack>
        </TabContext>
      </Container>
    </div>
  );
}
