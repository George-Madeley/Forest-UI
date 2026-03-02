"use client";

import TextField, { TextFieldProps } from "@mui/material/TextField";
import { ChangeEvent } from "react";

import { Cardinal, Decimal, isCardinalNegative } from "../../utils/coordinates";

interface CoordinateDecimalFieldProps extends Omit<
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
  value: Decimal;
  /**
   * The callback to the onchange event
   * @param value - The newly entered value
   */
  onChange: (value: Decimal) => void;
}

/**
 * Coordinate Decimal Field Component
 */
export function CoordinateDecimalField(props: CoordinateDecimalFieldProps) {
  const { value, onChange, direction, ...textFieldProps } = props;

  const minus = isCardinalNegative(value.cardinal) ? "-" : "";

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    console.log(`target: ${event.target.value}`);
    const isNegative = event.target.value.startsWith("-");
    const cardinal: Cardinal =
      direction === "lat" ? (isNegative ? "S" : "N") : isNegative ? "W" : "E";
    let degrees = Number(event.target.value);
    degrees = Math.abs(Number.isNaN(degrees) ? 0 : degrees);
    const maxDegrees = direction === "lat" ? 90 : 180;
    if (degrees > maxDegrees) {
      return;
    }
    onChange({
      cardinal,
      degrees,
    });
  };

  return (
    <TextField
      {...textFieldProps}
      onChange={handleChange}
      type="number"
      value={minus + String(value.degrees || "")}
    />
  );
}
