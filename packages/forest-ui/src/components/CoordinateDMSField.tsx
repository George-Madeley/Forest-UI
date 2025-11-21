import { ChangeEvent, useState } from "react";

import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

import { Cardinal, DMS, DmsUnits, serializeDMS } from "../utils/coordinates";

/**
 * Coordinate DMS Field Props
 */
interface CoordinateDmsFieldProps {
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
   * Whether the field is disabled
   */
  disabled?: boolean;
  /**
   * Field label
   */
  label?: string;
  /**
   * Split the field into three separate fields. One for Degrees, one for
   * minutes, and the other for seconds
   */
  split?: boolean;
}

/**
 * Coordinate DMS Field component
 */
export function CoordinateDmsField(props: CoordinateDmsFieldProps) {
  /**
   * Control the entered unit. Used if split is disabled
   */
  const [unit, setUnit] = useState<DmsUnits | "">("");

  /**
   * Error flag if the entered value is in valid
   */
  const [hasError, setHasError] = useState<boolean>(false);

  /**
   * Serialize the provide value into the DMS format
   */
  const serializedValue = serializeDMS(props.value);

  /**
   * Handle value changes. Used if `props.split` is enabled
   */
  const handleValueChange =
    (key: keyof ExplicitOmit<DMS, "cardinal">) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value: number = Number.isNaN(Number(event.target.value))
        ? 0
        : Number(event.target.value);
      props.onChange({
        ...props.value,
        [key]: value,
      });
    };

  /**
   * Update the auto-predict unit based on what has come before. Only used if
   * `props.split` is disabled
   */
  const updateUnit = (value: string) => {
    if (value.includes('"')) {
      setUnit("");
    } else if (value.includes("'")) {
      setUnit('"');
    } else if (value.includes("°")) {
      setUnit("'");
    } else {
      setUnit("°");
    }
    return value;
  };

  /**
   * Handles field changes if `props.split` is disabled
   * @param unit - The DDM unit i.e., "'" or "°"
   */
  const handleChange =
    (unit: DmsUnits | "") =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      // As "°" is difficult to enter on computers (not mobile phones), allow
      // the user to enter a "*" instead. This is be replaced with "°"
      const value = updateUnit(
        event.target.value.replace("*", "°").replace(" ", unit)
      );

      // Regex based on direction
      const pattern =
        props.direction === "lat"
          ? new RegExp(
              /^((?:\d*\.)?\d+)°((?:\d*\.)?\d+)'((?:\d*\.)?\d+)"([ns])$/gim
            )
          : new RegExp(
              /^((?:\d*\.)?\d+)°((?:\d*\.)?\d+)'((?:\d*\.)?\d+)"([ew])$/gim
            );
      const match = pattern.exec(value);

      if (match) {
        setHasError(false);
        const degrees = parseFloat(match[1]);
        const minutes = parseFloat(match[2]);
        const seconds = parseFloat(match[3]);
        const cardinal = match[4].toUpperCase() as Cardinal;
        props.onChange({
          cardinal,
          degrees,
          minutes,
          seconds,
        });
      } else {
        setHasError(true);
      }
    };

  return props.split ? (
    <Stack
      direction={{ xs: "column", md: "row" }}
      gap={1}
      sx={{ display: "flex" }}
    >
      <TextField
        disabled={props.disabled}
        label="degrees"
        onChange={handleValueChange("degrees")}
        slotProps={{
          input: {
            endAdornment: <InputAdornment position="end">&deg;</InputAdornment>,
          },
        }}
        sx={{ flex: 1 }}
        value={props.value.degrees}
      />
      <TextField
        disabled={props.disabled}
        label="minutes"
        onChange={handleValueChange("minutes")}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">&prime;</InputAdornment>
            ),
          },
        }}
        sx={{ flex: 1 }}
        value={props.value.minutes}
      />
      <TextField
        disabled={props.disabled}
        label="seconds"
        onChange={handleValueChange("seconds")}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">&Prime;</InputAdornment>
            ),
          },
        }}
        sx={{ flex: 1 }}
        value={props.value.seconds}
      />
    </Stack>
  ) : (
    <TextField
      disabled={props.disabled}
      error={hasError}
      fullWidth
      helperText={
        hasError &&
        `<degrees>°<minutes>'<seconds>"${props.direction === "lat" ? "N/S" : "E/W"}`
      }
      label={props.label}
      onChange={handleChange(unit)}
      slotProps={{
        htmlInput: {
          sx: {
            paddingLeft: "14px",
            zIndex: 1,
          },
        },
        input: {
          startAdornment: (
            <TextField
              disabled
              fullWidth
              sx={{
                color: (theme) => theme.palette.action.disabled,
                position: "absolute",
                borderColor: "none",
                "& *": {
                  border: "none",
                },
              }}
              value={serializedValue + unit}
            />
          ),
        },
      }}
      sx={{ position: "relative", "&>.MuiInputBase-root": { pl: 0 } }}
      value={serializedValue}
    />
  );
}
