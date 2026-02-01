"use client";

import FormHelperText from "@mui/material/FormHelperText";
import InputAdornment from "@mui/material/InputAdornment";
import Stack, { StackProps } from "@mui/material/Stack";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { ChangeEvent, useCallback, useEffect, useState } from "react";

import { Cardinal, DMS, DmsUnits, serializeDMS } from "../utils/coordinates";

/**
 * Coordinate DMS Field Props
 */
interface CoordinateDmsFieldProps extends Omit<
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
  const { direction, value, onChange, split, gap, ...textFieldProps } = props;

  /**
   * Internal raw input string - the source of truth for what user is typing
   */
  const [inputValue, setInputValue] = useState<string>(() =>
    serializeDMS(value)
  );

  /**
   * Control the entered unit. Used if split is disabled
   */
  const [unit, setUnit] = useState<DmsUnits | "">("");

  /**
   * Error flag if the entered value is in valid
   */
  const [hasError, setHasError] = useState<boolean>(false);

  /**
   * Update the auto-predict unit based on what has come before. Only used if
   * `split` is disabled
   */
  const updateUnit = useCallback((value: string) => {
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
  }, []);

  /**
   * Sync internal state when external value changes
   * (but only if it's different from what we'd parse from current input)
   */
  useEffect(() => {
    if (!split) {
      const pattern =
        direction === "lat"
          ? new RegExp(
              /^((?:\d*\.)?\d+)°((?:\d*\.)?\d+)'((?:\d*\.)?\d+)"([ns])$/gim
            )
          : new RegExp(
              /^((?:\d*\.)?\d+)°((?:\d*\.)?\d+)'((?:\d*\.)?\d+)"([ew])$/gim
            );

      const match = pattern.exec(inputValue);

      // Check if current input matches the external value
      const currentParsedMatches =
        match &&
        parseFloat(match[1]) === value.degrees &&
        parseFloat(match[2]) === value.minutes &&
        parseFloat(match[3]) === value.seconds &&
        match[4].toUpperCase() === value.cardinal;

      // Only update if external value differs from what we have
      if (!currentParsedMatches) {
        const newInputValue = serializeDMS(value);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setInputValue(newInputValue);
        setHasError(false);
        updateUnit(newInputValue);
      }
    }
  }, [value, direction, split, inputValue, updateUnit]);

  /**
   * Handle value changes. Used if `split` is enabled
   */
  const handleValueChange = useCallback(
    (key: keyof ExplicitOmit<DMS, "cardinal">) =>
      (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const newValue: number = Number.isNaN(Number(event.target.value))
          ? 0
          : Number(event.target.value);
        onChange({
          ...value,
          [key]: newValue,
        });
      },
    [onChange, value]
  );

  /**
   * Handles field changes if `split` is disabled
   * @param unit - The DDM unit i.e., "'" or "°"
   */
  const handleChange =
    (unit: DmsUnits | "") =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      // As "°" is difficult to enter, allow "*" as substitute
      let rawValue = event.target.value.replace("*", "°");

      // Auto-insert unit if user types space
      if (rawValue.endsWith(" ") && unit) {
        rawValue = rawValue.slice(0, -1) + unit;
      }

      // Regex based on direction
      const pattern =
        direction === "lat"
          ? new RegExp(
              /^((?:\d*\.)?\d+)°((?:\d*\.)?\d+)'((?:\d*\.)?\d+)"([ns])$/gim
            )
          : new RegExp(
              /^((?:\d*\.)?\d+)°((?:\d*\.)?\d+)'((?:\d*\.)?\d+)"([ew])$/gim
            );
      const match = pattern.exec(rawValue);

      if (match) {
        setHasError(false);
        const degrees = parseFloat(match[1]);
        const minutes = parseFloat(match[2]);
        const seconds = parseFloat(match[3]);
        const cardinal = match[4].toUpperCase() as Cardinal;

        // Validate ranges
        const maxDegrees = direction === "lat" ? 90 : 180;
        if (degrees > maxDegrees || minutes >= 60) {
          setHasError(true);
          return;
        }

        onChange({
          cardinal,
          degrees,
          minutes,
          seconds,
        });
      } else if (rawValue === "") {
        // Handle empty input - reset to default or keep error state
        setHasError(false);
      } else {
        // Invalid format but still in progress
        setHasError(rawValue.includes("'") && rawValue.includes("°"));
      }
    };

  return split ? (
    <Stack>
      <Stack direction={{ xs: "column", md: "row" }} gap={gap}>
        <TextField
          {...textFieldProps}
          label="Degrees"
          onChange={handleValueChange("degrees")}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">&deg;</InputAdornment>
              ),
            },
          }}
          sx={{ flex: 1, ...textFieldProps.sx }}
          value={value.degrees}
        />
        <TextField
          {...textFieldProps}
          label="Minutes"
          onChange={handleValueChange("minutes")}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">&prime;</InputAdornment>
              ),
            },
          }}
          sx={{ flex: 1, ...textFieldProps.sx }}
          value={value.minutes}
        />
        <TextField
          {...textFieldProps}
          label="Seconds"
          onChange={handleValueChange("seconds")}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">&Prime;</InputAdornment>
              ),
            },
          }}
          sx={{ flex: 1, ...textFieldProps.sx }}
          value={value.seconds}
        />
      </Stack>
      {hasError ? (
        <FormHelperText error={hasError}>
          &gt;degrees&let;*&gt;minutes&lt;&apos;&gt;seconds&lt;&quot;
          {direction === "lat" ? "N/S" : "E/W"}
        </FormHelperText>
      ) : (
        props.helperText && (
          <FormHelperText error={props.error}>
            {props.helperText}
          </FormHelperText>
        )
      )}
    </Stack>
  ) : (
    <TextField
      {...textFieldProps}
      error={hasError || textFieldProps.error}
      helperText={
        (hasError &&
          `<degrees>°<minutes>'<seconds>"${direction === "lat" ? "N/S" : "E/W"}`) ||
        textFieldProps.helperText
      }
      onChange={handleChange(unit)}
      slotProps={{
        ...textFieldProps.slotProps,
        htmlInput: {
          ...textFieldProps.slotProps?.htmlInput,
          sx: {
            paddingLeft: "14px",
            zIndex: 1,
          },
        },
        input: {
          ...textFieldProps.slotProps?.input,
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
              value={inputValue + unit}
            />
          ),
        },
      }}
      sx={{
        position: "relative",
        "&>.MuiInputBase-root": { pl: 0 },
        ...textFieldProps.sx,
      }}
      value={inputValue}
    />
  );
}
