"use client";

import { StackProps } from "@mui/material/Stack";
import { TextFieldProps } from "@mui/material/TextField";

import {
  CoordinateFormat,
  CoordinateFormatType,
  DDM,
  Decimal,
  DMS,
  isDDM,
  isDecimal,
  isDMS,
} from "../../utils/coordinates";
import { CoordinateDDMField } from "./CoordinateDDMField";
import { CoordinateDecimalField } from "./CoordinateDecimalField";
import { CoordinateDmsField } from "./CoordinateDMSField";

/**
 * Coordinate Field Props
 */
interface CoordinateFieldProps<
  Format extends CoordinateFormat = "decimal",
> extends Omit<TextFieldProps, "onChange" | "value"> {
  /**
   * The coordinate format to use
   */
  format?: Format;
  /**
   * Direction (i.e., latitude or longitude)
   */
  direction: "lat" | "lng";
  /**
   * The controlled value
   */
  value: CoordinateFormatType<Format>;
  /**
   * The callback to the onchange event
   * @param value - The newly entered value
   */
  onChange: (value: CoordinateFormatType<Format>) => void;
  /**
   * The spacing between the TextFields and HelperText when `split` is true
   */
  spacing?: StackProps["spacing"];
}

/**
 * Coordinate Field Component
 *
 * Renders a field to enter in coordinates in either decimal, Degrees Decimal
 * Minutes, or Degrees Minutes Seconds format.
 */
export default function CoordinateField<
  Format extends CoordinateFormat = "decimal",
>(props: CoordinateFieldProps<Format>) {
  const {
    format = "decimal",
    direction,
    value,
    onChange,
    spacing,
    ...textFieldProps
  } = props;

  if (format === "DDM" && isDDM(value))
    return (
      <CoordinateDDMField
        {...textFieldProps}
        autoComplete="off"
        direction={direction}
        onChange={onChange as (value: DDM) => void}
        spacing={spacing}
        sx={{
          "& input[type=number]::-webkit-outer-spin-button": {
            "-webkit-appearance": "none",
            margin: 0,
          },
          "& input[type=number]::-webkit-inner-spin-button": {
            "-webkit-appearance": "none",
            margin: 0,
          },
          ...textFieldProps.sx,
        }}
        value={value}
      />
    );
  else if (format === "DMS" && isDMS(value))
    return (
      <CoordinateDmsField
        {...textFieldProps}
        autoComplete="off"
        direction={props.direction}
        onChange={onChange as (value: DMS) => void}
        spacing={spacing}
        sx={{
          "& input[type=number]::-webkit-outer-spin-button": {
            "-webkit-appearance": "none",
            margin: 0,
          },
          "& input[type=number]::-webkit-inner-spin-button": {
            "-webkit-appearance": "none",
            margin: 0,
          },
          ...textFieldProps.sx,
        }}
        value={value}
      />
    );
  else if (format === "decimal" && isDecimal(value))
    return (
      <CoordinateDecimalField
        {...textFieldProps}
        autoComplete="off"
        direction={direction}
        onChange={onChange as (value: Decimal) => void}
        sx={{
          "& input[type=number]::-webkit-outer-spin-button": {
            "-webkit-appearance": "none",
            margin: 0,
          },
          "& input[type=number]::-webkit-inner-spin-button": {
            "-webkit-appearance": "none",
            margin: 0,
          },
          ...textFieldProps.sx,
        }}
        value={value}
      />
    );
  else throw new Error("Coordinate format does not match value type");
}
