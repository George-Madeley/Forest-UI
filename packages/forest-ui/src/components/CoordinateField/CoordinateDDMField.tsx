"use client";

import FormHelperText from "@mui/material/FormHelperText";
import InputAdornment from "@mui/material/InputAdornment";
import Stack, { StackProps } from "@mui/material/Stack";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { ChangeEvent } from "react";

import { Cardinal, DDM, isCardinalNegative } from "../../utils/coordinates";

/**
 * Coordinate DDM Field Props
 */
interface CoordinateDDMFieldProps extends Omit<
  TextFieldProps,
  "onChange" | "value"
> {
  /**
   * Direction (i.e., latitude or longitude)
   */
  direction: "lat" | "lng";
  /**
   * The controlled value
   */
  value: DDM;
  /**
   * The callback to the onchange event
   * @param value - The newly entered value
   */
  onChange: (value: DDM) => void;
  /**
   * Split the field into two separate fields. One for Degrees and the other for
   * decimal minutes
   */
  split?: boolean;
  /**
   * The spacing between the TextFields and HelperText when `split` is true
   */
  spacing?: StackProps["spacing"];
}

/**
 * Coordinate DDM field component
 */
export function CoordinateDDMField(props: CoordinateDDMFieldProps) {
  const { direction, value, onChange, spacing, ...textFieldProps } = props;

  const numberDecimals = 4;
  const multiplier = Math.pow(10, numberDecimals);

  const minus = isCardinalNegative(value.cardinal) ? "-" : "";

  const handleDegreeChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const isNegative = event.target.value.startsWith("-");
    const cardinal: Cardinal =
      direction === "lat" ? (isNegative ? "S" : "N") : isNegative ? "W" : "E";
    let degrees = Math.floor(Number(event.target.value));
    degrees = Math.abs(Number.isNaN(degrees) ? 0 : degrees);
    const maxDegrees = direction === "lat" ? 90 : 180;
    if (degrees > maxDegrees) {
      return;
    }
    onChange({
      ...value,
      cardinal,
      degrees,
    });
  };

  const handleMinutesChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const maxDegrees = direction === "lat" ? 90 : 180;
    let minutes = Number(event.target.value);
    minutes = Math.abs(Number.isNaN(minutes) ? 0 : minutes);
    minutes = Math.floor(minutes * multiplier) / multiplier;
    if (minutes >= 60 || value.degrees >= maxDegrees) {
      return;
    }
    onChange({
      ...value,
      minutes,
    });
  };

  return (
    <Stack spacing={spacing}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={spacing}>
        <TextField
          {...textFieldProps}
          label="Degrees"
          onChange={handleDegreeChange}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">&deg;</InputAdornment>
              ),
            },
          }}
          sx={{ flex: 1, ...textFieldProps.sx }}
          value={minus + String(Math.floor(value.degrees) || "")}
        />
        <TextField
          {...textFieldProps}
          label="Decimal Minutes"
          onChange={handleMinutesChange}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">&prime;</InputAdornment>
              ),
            },
          }}
          sx={{ flex: 1, ...textFieldProps.sx }}
          type="number"
          value={String(
            Math.floor(value.minutes * multiplier) / multiplier || ""
          )}
        />
      </Stack>
      {props.helperText && (
        <FormHelperText error={props.error}>{props.helperText}</FormHelperText>
      )}
    </Stack>
  );
}
