"use client";

import { styled, useThemeProps } from "@mui/material/styles";
import { TextFieldProps } from "@mui/material/TextField";
import { Ref } from "react";

import {
  CoordinateFormat,
  CoordinateFormatType,
  Ddm,
  Decimal,
  Dms,
  isDdm,
  isDecimal,
  isDms,
} from "../../utils/coordinates";
import { CoordinateDdmField } from "../CoordinateDdmField";
import { CoordinateDecimalField } from "../CoordinateDecimalField";
import { CoordinateDmsField } from "../CoordinateDmsField";
import coordinateFieldClasses from "./coordinateFieldClasses";

/**
 * Props for the coordinate field wrapper.
 */
export interface CoordinateFieldProps<
  Format extends CoordinateFormat,
> extends Omit<TextFieldProps, "onChange" | "value" | "ref"> {
  /**
   * The target coordinate format.
   */
  format?: Format;
  /**
   * The coordinate direction.
   */
  direction: "lat" | "lng";
  /**
   * The controlled value for the selected format.
   */
  value: CoordinateFormatType<Format>;
  /**
   * Callback fired when the value changes.
   *
   * @param value - The updated value in the selected format.
   */
  onChange: (value: CoordinateFormatType<Format>) => void;
  /**
   * Vertical/horizontal spacing between split inputs when applicable.
   */
  spacing?: number;
  /**
   * Ref to the root element.
   */
  ref?: Ref<HTMLDivElement>;
}

/**
 * Root wrapper for the coord field.
 */
const CoordinateFieldRoot = styled("div", {
  name: "ForestCoordinateField",
  slot: "root",
})({
  /**
   * The wrapper itself contains the selected field renderer. The styling
   * is intentionally minimal because the actual UI formatting is delegated
   * to the underlying field component.
   */
  display: "block",
  width: "100%",
});

/**
 * Renders the correct coordinate field for the selected format. Throws when
 * `value` doesn't have exactly the shape of `format`, e.g. a DDM value with
 * `format="decimal"`.
 *
 * @param inProps - The wrapper props.
 * @returns The appropriate coordinate input based on `format`.
 */
export function CoordinateField<Format extends CoordinateFormat>(
  inProps: CoordinateFieldProps<Format>
) {
  /** Incoming props merged with `ForestCoordinateField` theme default props. */
  const props: CoordinateFieldProps<Format> = useThemeProps({
    props: inProps,
    name: "ForestCoordinateField",
  });

  /** Wrapper props; the remainder is forwarded to the concrete field. */
  const {
    // eslint-disable-next-line react/prop-types
    format = "decimal",
    // eslint-disable-next-line react/prop-types
    direction,
    // eslint-disable-next-line react/prop-types
    value,
    // eslint-disable-next-line react/prop-types
    onChange,
    // eslint-disable-next-line react/prop-types
    spacing,
    // eslint-disable-next-line react/prop-types
    ref,
    ...textFieldProps
  } = props;

  /**
   * The wrapper renders the correct concrete field based on the selected format.
   * This ensures the parent component can keep a single prop interface without
   * knowing the underlying coordinate representation.
   */
  if (format === "DDM" && isDdm(value) && !isDms(value)) {
    return (
      <CoordinateFieldRoot className={coordinateFieldClasses.root} ref={ref}>
        <CoordinateDdmField
          {...textFieldProps}
          autoComplete="off"
          direction={direction}
          onChange={onChange as (value: Ddm) => void}
          spacing={spacing}
          sx={{ ...textFieldProps.sx }}
          value={value}
        />
      </CoordinateFieldRoot>
    );
  }

  if (format === "DMS" && isDms(value)) {
    return (
      <CoordinateFieldRoot className={coordinateFieldClasses.root} ref={ref}>
        <CoordinateDmsField
          {...textFieldProps}
          autoComplete="off"
          direction={direction}
          onChange={onChange as (value: Dms) => void}
          spacing={spacing}
          sx={{ ...textFieldProps.sx }}
          value={value}
        />
      </CoordinateFieldRoot>
    );
  }

  if (format === "decimal" && isDecimal(value) && !isDdm(value)) {
    return (
      <CoordinateFieldRoot className={coordinateFieldClasses.root} ref={ref}>
        <CoordinateDecimalField
          {...textFieldProps}
          autoComplete="off"
          direction={direction}
          onChange={onChange as (value: Decimal) => void}
          sx={{ ...textFieldProps.sx }}
          value={value}
        />
      </CoordinateFieldRoot>
    );
  }

  throw new Error("Coordinate format does not match value type");
}

export default CoordinateField;
