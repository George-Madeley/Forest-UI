"use client";

import { StackProps } from "@mui/material/Stack";
import { TextFieldProps } from "@mui/material/TextField";

import {
  CoordinateFormat,
  DDM,
  DMS,
  toDDM,
  toDecimal,
  toDMS,
} from "../utils/coordinates";
import { CoordinateDDMField } from "./CoordinateDDMField";
import { CoordinateDecimalField } from "./CoordinateDecimalField";
import { CoordinateDmsField } from "./CoordinateDMSField";

/**
 * Coordinate Field Props
 */
interface CoordinateFieldProps extends Omit<
  TextFieldProps,
  "onChange" | "value"
> {
  /**
   * The coordinate format to use
   */
  format?: CoordinateFormat;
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
 * Coordinate Field Component
 *
 * Renders a field to enter in coordinates in either decimal, Degrees Decimal
 * Minutes, or Degrees Minutes Seconds format.
 */
export default function CoordinateField(props: CoordinateFieldProps) {
  const {
    format = "decimal",
    direction,
    value,
    onChange,
    split,
    gap,
    ...textFieldProps
  } = props;

  /**
   * Handle changes to the DMS field
   * @param value - The entered DMS value
   */
  const handleDmsChange = (value: DMS) => onChange(toDecimal(value));

  /**
   * Handle changes to the DDM field
   * @param value - The entered DDM value
   */
  const handleDdmChange = (value: DDM) => onChange(toDecimal(value));

  // Renders the corresponding input based on the provided coordinate format
  switch (format) {
    case "decimal":
      return (
        <CoordinateDecimalField
          {...textFieldProps}
          onChange={onChange}
          value={value}
        />
      );
      break;
    case "DDM":
      return (
        <CoordinateDDMField
          {...textFieldProps}
          direction={direction}
          gap={gap}
          onChange={handleDdmChange}
          split={split}
          value={toDDM(value, direction)}
        />
      );
      break;
    case "DMS":
      return (
        <CoordinateDmsField
          {...textFieldProps}
          direction={props.direction}
          gap={gap}
          onChange={handleDmsChange}
          split={split}
          value={toDMS(value, direction)}
        />
      );
  }
}
