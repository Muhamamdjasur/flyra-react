import React from "react";
import { Autocomplete, Box, MenuItem, TextField } from "@mui/material";
import { PassengerInput } from "../../../lib/types/passenger";
import { PassengerGender } from "../../../lib/enums/passenger.enum";
import { NATIONALITIES } from "../../../lib/config";

interface PassengerFormProps {
  index: number;
  passenger: PassengerInput;
  onChange: (passenger: PassengerInput) => void;
}

/** one passenger, written like in the passport **/
export default function PassengerForm(props: PassengerFormProps) {
  const { index, passenger, onChange } = props;

  /** HANDLERS **/
  const change = (key: keyof PassengerInput, value: string) => {
    onChange({ ...passenger, [key]: value });
  };

  const latin = (value: string) =>
    value.toUpperCase().replace(/[^A-Z' -]/g, "");

  return (
    <Box className={"passenger-form"}>
      <Box className={"passenger-title"}>Passenger {index + 1}</Box>
      <Box className={"passenger-grid"}>
        <TextField
          label="First name"
          placeholder="JASUR"
          value={passenger.firstName}
          onChange={(e) => change("firstName", latin(e.target.value))}
          helperText="Latin letters, like in the passport"
        />
        <TextField
          label="Last name"
          placeholder="MUHAMMADJONOV"
          value={passenger.lastName}
          onChange={(e) => change("lastName", latin(e.target.value))}
        />
        <TextField
          select
          label="Gender"
          value={passenger.gender}
          onChange={(e) => change("gender", e.target.value)}
        >
          <MenuItem value={PassengerGender.MALE}>Male</MenuItem>
          <MenuItem value={PassengerGender.FEMALE}>Female</MenuItem>
        </TextField>
        <TextField
          label="Birth date"
          type="date"
          value={passenger.birthDate}
          onChange={(e) => change("birthDate", e.target.value)}
          InputLabelProps={{ shrink: true }}
        />
        <Autocomplete
          freeSolo
          options={NATIONALITIES}
          inputValue={passenger.nationality}
          onInputChange={(e, value) => change("nationality", value)}
          renderInput={(params) => (
            <TextField {...params} label="Nationality" />
          )}
        />
        <TextField
          label="Passport number"
          placeholder="AA1234567"
          value={passenger.passportNumber}
          onChange={(e) =>
            change(
              "passportNumber",
              e.target.value
                .toUpperCase()
                .replace(/[^A-Z0-9]/g, "")
                .slice(0, 9)
            )
          }
        />
        <TextField
          label="Passport expiry"
          type="date"
          value={passenger.passportExpiry}
          onChange={(e) => change("passportExpiry", e.target.value)}
          InputLabelProps={{ shrink: true }}
        />
      </Box>
    </Box>
  );
}
