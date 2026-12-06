import React from "react";
import { Step, StepLabel, Stepper } from "@mui/material";

const STEPS = ["Passengers", "Payment", "E-tickets"];

/** 0: passengers, 1: payment, 2: e-tickets **/
export default function CheckoutSteps(props: { active: number }) {
  return (
    <Stepper
      activeStep={props.active}
      alternativeLabel
      className={"checkout-steps"}
    >
      {STEPS.map((label) => (
        <Step key={label}>
          <StepLabel>{label}</StepLabel>
        </Step>
      ))}
    </Stepper>
  );
}
