"use client";

import { styled, useThemeProps } from "@mui/material/styles";
import { TextFieldProps } from "@mui/material/TextField";
import { ChangeEvent, Ref } from "react";

import { mergeClasses } from "../../utils/classes";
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
import coordinateFieldClasses, {
  CoordinateFieldClasses,
} from "./coordinateFieldClasses";

/**
 * Props for the coordinate field wrapper.
 */
export interface CoordinateFieldProps<
  Format extends CoordinateFormat,
> extends Omit<
  TextFieldProps,
  "onChange" | "value" | "defaultValue" | "ref" | "classes"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<CoordinateFieldClasses>;
  /**
   * The target coordinate format.
   */
  format?: Format;
  /**
   * The coordinate direction.
   */
  direction: "lat" | "lng";
  /**
   * The value in the selected format, when controlled with `onChange`. Leave
   * it out to let the field keep its own value, starting from `defaultValue`;
   * passing it, even as `undefined`, makes the field controlled.
   */
  value?: CoordinateFormatType<Format>;
  /**
   * The starting value in the selected format while uncontrolled.
   *
   * @defaultValue 0° north or east
   */
  defaultValue?: CoordinateFormatType<Format>;
  /**
   * Callback fired when the value changes.
   *
   * @param event - The change event of the input the user edited.
   * @param value - The updated value in the selected format.
   */
  onChange?: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    value: CoordinateFormatType<Format>
  ) => void;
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
 * `value`, or else `defaultValue`, doesn't have exactly the shape of `format`,
 * e.g. a DDM value with `format="decimal"`; keep `format` fixed while
 * uncontrolled.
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
    defaultValue,
    // eslint-disable-next-line react/prop-types
    onChange,
    // eslint-disable-next-line react/prop-types
    spacing,
    // eslint-disable-next-line react/prop-types
    ref,
    // eslint-disable-next-line react/prop-types
    classes: classesProp,
    ...textFieldProps
  } = props;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(coordinateFieldClasses, classesProp);

  /** Whether `value` controls the field: the prop is given, even `undefined`. */
  const controlled = "value" in props;
  /** The value whose shape must match `format`, if either is given. */
  const shape = value ?? defaultValue;

  /**
   * The wrapper renders the correct concrete field based on the selected format.
   * This ensures the parent component can keep a single prop interface without
   * knowing the underlying coordinate representation.
   */
  if (format === "DDM" && (!shape || (isDdm(shape) && !isDms(shape)))) {
    return (
      <CoordinateFieldRoot className={classes.root} ref={ref}>
        <CoordinateDdmField
          {...textFieldProps}
          autoComplete="off"
          defaultValue={defaultValue as Ddm | undefined}
          direction={direction}
          onChange={
            onChange as
              | ((
                  event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
                  value: Ddm
                ) => void)
              | undefined
          }
          spacing={spacing}
          sx={{ ...textFieldProps.sx }}
          {...(controlled ? { value: value as Ddm | undefined } : {})}
        />
      </CoordinateFieldRoot>
    );
  }

  if (format === "DMS" && (!shape || isDms(shape))) {
    return (
      <CoordinateFieldRoot className={classes.root} ref={ref}>
        <CoordinateDmsField
          {...textFieldProps}
          autoComplete="off"
          defaultValue={defaultValue as Dms | undefined}
          direction={direction}
          onChange={
            onChange as
              | ((
                  event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
                  value: Dms
                ) => void)
              | undefined
          }
          spacing={spacing}
          sx={{ ...textFieldProps.sx }}
          {...(controlled ? { value: value as Dms | undefined } : {})}
        />
      </CoordinateFieldRoot>
    );
  }

  if (format === "decimal" && (!shape || (isDecimal(shape) && !isDdm(shape)))) {
    return (
      <CoordinateFieldRoot className={classes.root} ref={ref}>
        <CoordinateDecimalField
          {...textFieldProps}
          autoComplete="off"
          defaultValue={defaultValue as Decimal | undefined}
          direction={direction}
          onChange={
            onChange as
              | ((
                  event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
                  value: Decimal
                ) => void)
              | undefined
          }
          sx={{ ...textFieldProps.sx }}
          {...(controlled ? { value: value as Decimal | undefined } : {})}
        />
      </CoordinateFieldRoot>
    );
  }

  throw new Error("Coordinate format does not match value type");
}

export default CoordinateField;
