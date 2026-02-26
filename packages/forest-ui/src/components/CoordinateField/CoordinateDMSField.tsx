"use client";

import FormHelperText from "@mui/material/FormHelperText";
import InputAdornment from "@mui/material/InputAdornment";
import Stack, { StackProps } from "@mui/material/Stack";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { ChangeEvent } from "react";

import { Cardinal } from "../../../../../web/src/gen/forest-ui/esm/utils/coordinates";
import { DMS, isCardinalNegative } from "../../utils/coordinates";

/**
 * Coordinate DMS Field Props
 */
interface CoordinateDmsFieldProps
  extends Omit<TextFieldProps, "onChange" | "value"> {
  /**
   * Direction (i.e., latitude or longitude)
   */
  direction: "lat" | "lng";
  /**
   * The controlled value
   */
  value: DMS;
  /**
   * The callback to the onchange event
   * @param value - The newly entered value
   */
  onChange: (value: DMS) => void;
  /**
   * Split the field into three separate fields. One for Degrees, one for
   * minutes, and the other for seconds
   */
  split?: boolean;
  /**
   * The gap between the TextFields and HelperText when `split` is true
   */
  gap?: StackProps["gap"];
}

/**
 * Coordinate DMS Field component
 */
export function CoordinateDmsField(props: CoordinateDmsFieldProps) {
  const { direction, value, onChange, gap, ...textFieldProps } = props;

  const minus = isCardinalNegative(value.cardinal) ? "-" : "";

  const handleDegreeChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const isNegative = event.target.value.startsWith("-");
    const cardinal: Cardinal =
      direction === "lat" ? (isNegative ? "S" : "N") : isNegative ? "W" : "E";
    let degrees = Math.floor(Number(event.target.value));
    degrees = Number.isNaN(degrees) ? 0 : degrees;
    degrees *= isNegative ? -1 : 1;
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
    minutes = Math.floor(Math.abs(Number.isNaN(minutes) ? 0 : minutes));
    if (minutes >= 60 || value.degrees >= maxDegrees) {
      return;
    }
    onChange({
      ...value,
      minutes,
    });
  };

  const handleSecondsChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const maxDegrees = direction === "lat" ? 90 : 180;
    let seconds = Number(event.target.value);
    seconds = Math.floor(Math.abs(Number.isNaN(seconds) ? 0 : seconds));
    if (seconds >= 60 || value.minutes >= 60 || value.degrees >= maxDegrees) {
      return;
    }
    onChange({
      ...value,
      seconds,
    });
  };

  return (
    <Stack>
      <Stack direction={{ xs: "column", md: "row" }} gap={gap}>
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
          label="Minutes"
          onChange={handleMinutesChange}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">&prime;</InputAdornment>
              ),
            },
          }}
          sx={{ flex: 1, ...textFieldProps.sx }}
          value={Math.floor(value.minutes) || ""}
        />
        <TextField
          {...textFieldProps}
          label="Seconds"
          onChange={handleSecondsChange}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">&Prime;</InputAdornment>
              ),
            },
          }}
          sx={{ flex: 1, ...textFieldProps.sx }}
          value={Math.floor(value.seconds) || ""}
        />
      </Stack>
      {props.helperText && (
        <FormHelperText error={props.error}>{props.helperText}</FormHelperText>
      )}
    </Stack>
  );
}
