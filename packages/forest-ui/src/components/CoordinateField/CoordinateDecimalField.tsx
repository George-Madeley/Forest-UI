"use client";

import TextField, { TextFieldProps } from "@mui/material/TextField";
import { ChangeEvent } from "react";

interface CoordinateDecimalFieldProps
  extends Omit<TextFieldProps, "onChange" | "value"> {
  /**
   * Direction (i.e., latitude or longitude)
   */
  direction: "lat" | "lng";
  /**
   * The controlled value
   */
  value: number;
  /**
   * The callback to the onchange event
   * @param value - The newly entered value
   */
  onChange: (value: number) => void;
}

/**
 * Coordinate Decimal Field Component
 */
export function CoordinateDecimalField(props: CoordinateDecimalFieldProps) {
  const { value, onChange, direction, ...textFieldProps } = props;

  return (
    <TextField
      {...textFieldProps}
      onChange={(
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      ) => {
        const value = Number(event.target.value);
        if (
          (direction === "lat" && value <= 90 && value >= -90) ||
          (direction === "lng" && value <= 180 && value >= -180)
        )
          onChange(value);
      }}
      type="number"
      value={String(value)}
    />
  );
}
