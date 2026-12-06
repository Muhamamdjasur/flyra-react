import React from "react";
import { Box, Button, TextField } from "@mui/material";
import {
  CardInput,
  PaymentOption,
  formatCardNumber,
  formatExpiry,
} from "../../../lib/payment";

interface CardFormProps {
  option: PaymentOption;
  card: CardInput;
  setCard: (card: CardInput) => void;
}

/** card details stay in the browser: they are never sent to the backend **/
export default function CardForm(props: CardFormProps) {
  const { option, card, setCard } = props;
  const withCvc = option.kind === "card";

  /** HANDLERS **/
  const testCardHandler = () => {
    const year = String((new Date().getFullYear() + 3) % 100).padStart(2, "0");
    setCard({
      number: formatCardNumber(option.testCard ?? ""),
      expiry: `12/${year}`,
      cvc: withCvc ? "123" : "",
      holder: withCvc ? "JASUR TEST" : "",
    });
  };

  return (
    <Box className={"card-form"}>
      <Box className={"card-row"}>
        <Box
          className={"card-preview"}
          sx={{ background: option.color, color: option.textColor }}
        >
          <span className={"card-brand"}>{option.label}</span>
          <span className={"card-number"}>
            {card.number || "•••• •••• •••• ••••"}
          </span>
          <Box className={"card-bottom"}>
            <span>{card.holder || (withCvc ? "CARD HOLDER" : "")}</span>
            <span>{card.expiry || "MM/YY"}</span>
          </Box>
        </Box>

        <Box className={"card-fields"}>
          <TextField
            label="Card number"
            placeholder="0000 0000 0000 0000"
            value={card.number}
            inputProps={{ inputMode: "numeric", autoComplete: "off" }}
            onChange={(e) =>
              setCard({ ...card, number: formatCardNumber(e.target.value) })
            }
            className={"card-field-wide"}
          />
          <TextField
            label="Expiry"
            placeholder="MM/YY"
            value={card.expiry}
            inputProps={{ inputMode: "numeric", autoComplete: "off" }}
            onChange={(e) =>
              setCard({ ...card, expiry: formatExpiry(e.target.value) })
            }
          />
          {withCvc && (
            <TextField
              label="CVC"
              type="password"
              value={card.cvc}
              inputProps={{ inputMode: "numeric", autoComplete: "off" }}
              onChange={(e) =>
                setCard({
                  ...card,
                  cvc: e.target.value.replace(/\D/g, "").slice(0, 3),
                })
              }
            />
          )}
          {withCvc && (
            <TextField
              label="Card holder"
              placeholder="JASUR TEST"
              value={card.holder}
              inputProps={{ autoComplete: "off" }}
              onChange={(e) =>
                setCard({
                  ...card,
                  holder: e.target.value.toUpperCase().replace(/[^A-Z ]/g, ""),
                })
              }
              className={"card-field-wide"}
            />
          )}
        </Box>
      </Box>
      <Box className={"card-hint"}>
        {withCvc
          ? "Demo: do not write a real card."
          : "Demo: after Pay we ask for the SMS code, like a real Uzcard / Humo payment."}
        <Button size="small" onClick={testCardHandler}>
          Use test card
        </Button>
      </Box>
    </Box>
  );
}
