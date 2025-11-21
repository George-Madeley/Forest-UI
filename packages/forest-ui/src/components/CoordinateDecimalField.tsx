import { ChangeEvent, useCallback } from "react";

import TextField from "@mui/material/TextField";

interface CoordinateDecimalFieldProps {
  /**
   * The controlled value
   */
  value: number;
  /**
   * The callback to the onchange event
   * @param value - The newly entered value
   */
  onChange: (value: number) => void;
  /**
   * Whether the field is disabled
   */
  disabled?: boolean;
  /**
   * Field label
   */
  label?: string;
}

/**
 * Coordinate Decimal Field Component
 */
export function CoordinateDecimalField(props: CoordinateDecimalFieldProps) {
  const value = String(props.value);

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      let inputValue = event.target.value;
      // Remove non-numeric characters except for the first decimal point and a leading '-'
      inputValue = inputValue.replace(/[^0-9.-]/g, "");
      // Ensure '-' is only at the beginning
      if (inputValue.indexOf("-") > 0) {
        inputValue = inputValue.replace(/-/g, "");
      }
      // Remove additional decimal points
      const parts = inputValue.split(".");
      if (parts.length > 2) {
        inputValue = parts[0] + "." + parts.slice(1).join("");
      }
      // Truncate to 6 decimal places without rounding
      if (parts.length === 2) {
        parts[1] = parts[1].substring(0, 6);
        inputValue = parts.join(".");
      }
      const value: number = Number.isNaN(Number(inputValue))
        ? 0
        : Number(inputValue);
      props.onChange(value);
    },
    [props]
  );

  return (
    <TextField
      disabled={props.disabled}
      fullWidth
      label={props.label}
      onChange={handleChange}
      value={value}
    />
  );
}
