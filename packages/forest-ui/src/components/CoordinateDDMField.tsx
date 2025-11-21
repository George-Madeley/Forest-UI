import { ChangeEvent, useCallback, useState } from "react";

import { Cardinal, DDM, DdmUnits, serializeDDM } from "../utils/coordinates";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";

/**
 * Coordinate DDM Field Props
 */
interface CoordinateDDMFieldProps {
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
   * Whether the field is disabled
   */
  disabled?: boolean;
  /**
   * Field label
   */
  label?: string;
  /**
   * Split the field into two separate fields. One for Degrees and the other for
   * decimal minutes
   */
  split?: boolean;
}

/**
 * Coordinate DDM field component
 */
export function CoordinateDDMField(props: CoordinateDDMFieldProps) {
  /**
   * Control the entered unit. Used if split is disabled
   */
  const [unit, setUnit] = useState<DdmUnits | "">("");

  /**
   * Error flag if the entered value is in valid
   */
  const [hasError, setHasError] = useState<boolean>(false);

  /**
   * Serialize the provide value into the DDM format
   */
  const serializedValue = serializeDDM(props.value);

  /**
   * Handle value changes. Used if `props.split` is enabled
   */
  const handleValueChange = useCallback(
    (key: keyof ExplicitOmit<DDM, "cardinal">) =>
      (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value: number = Number.isNaN(Number(event.target.value))
          ? 0
          : Number(event.target.value);
        props.onChange({
          ...props.value,
          [key]: value,
        });
      },
    [props]
  );

  /**
   * Update the auto-predict unit based on what has come before. Only used if
   * `props.split` is disabled
   */
  const updateUnit = useCallback((value: string) => {
    if (value.includes("'")) {
      setUnit("");
    } else if (value.includes("°")) {
      setUnit("'");
    } else {
      setUnit("°");
    }
    return value;
  }, []);

  /**
   * Handles field changes if `props.split` is disabled
   * @param unit - The DDM unit i.e., "'" or "°"
   */
  const handleChange =
    (unit: DdmUnits | "") =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      // As "°" is difficult to enter on computers (not mobile phones), allow
      // the user to enter a "*" instead. This is be replaced with "°"
      const value = updateUnit(
        event.target.value.replace("*", "°").replace(" ", unit)
      );

      // Regex based on direction
      const pattern =
        props.direction === "lat"
          ? new RegExp(/^((?:\d*\.)?\d+)°((?:\d*\.)?\d+)'([ns])$/gim)
          : new RegExp(/^((?:\d*\.)?\d+)°((?:\d*\.)?\d+)'([ew])$/gim);

      const match = pattern.exec(value);
      if (match) {
        setHasError(false);
        const degrees = parseFloat(match[1]);
        const minutes = parseFloat(match[2]);
        const cardinal = match[3].toUpperCase() as Cardinal;
        props.onChange({
          cardinal,
          degrees,
          minutes,
        });
      } else {
        // If the entered value does not match the RegEx, set the error flag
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
    </Stack>
  ) : (
    <TextField
      disabled={props.disabled}
      error={hasError}
      fullWidth
      helperText={
        hasError &&
        `<degrees>*<minutes>'${props.direction === "lat" ? "N/S" : "E/W"}`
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
