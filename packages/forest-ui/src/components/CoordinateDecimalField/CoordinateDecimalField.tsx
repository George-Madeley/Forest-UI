"use client";

import { styled, useThemeProps } from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import {
  ChangeEvent,
  FocusEvent,
  forwardRef,
  useEffect,
  useState,
} from "react";

import { mergeClasses } from "../../utils/classes";
import {
  Cardinal,
  Decimal,
  toDecimalDisplayString,
} from "../../utils/coordinates";
import coordinateDecimalFieldClasses, {
  CoordinateDecimalFieldClasses,
} from "./coordinateDecimalFieldClasses";

/**
 * Props for the decimal coordinate field component.
 */
export interface CoordinateDecimalFieldProps extends Omit<
  TextFieldProps,
  "onChange" | "value" | "defaultValue" | "classes"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<CoordinateDecimalFieldClasses>;
  /**
   * The coordinate direction.
   */
  direction: "lat" | "lng";
  /**
   * The value, when controlled with `onChange`. Leave it out to let the field
   * keep its own value, starting from `defaultValue`; passing it, even as
   * `undefined`, makes the field controlled, as a form library may.
   */
  value?: Decimal;
  /**
   * The starting value while uncontrolled.
   *
   * @defaultValue 0° north or east
   */
  defaultValue?: Decimal;
  /**
   * Callback fired when the user changes the value.
   *
   * @param event - The input's change event.
   * @param value - The updated decimal coordinate value.
   */
  onChange?: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    value: Decimal
  ) => void;
}

/**
 * Styled root for the decimal coordinate field.
 */
const CoordinateDecimalFieldRoot = styled(TextField, {
  name: "ForestCoordinateDecimalField",
  slot: "root",
})({});

/**
 * Decimal coordinate input component.
 *
 * This field supports temporary states such as "-", "", and "-0" while users are
 * still typing. Those values are not emitted upstream until a valid number is present.
 *
 * @param props - The component props.
 * @returns A themed decimal coordinate TextField.
 */
export const CoordinateDecimalField = forwardRef<
  HTMLDivElement,
  CoordinateDecimalFieldProps
>(function DecimalCoordinateField(inProps, ref) {
  /** Incoming props merged with the theme's default props. */
  const props = useThemeProps({
    props: inProps,
    name: "ForestCoordinateDecimalField",
  });

  /** `onBlur` is chained after the text reset; the rest go to the TextField. */
  const {
    direction,
    value: valueProp,
    defaultValue,
    onChange: onChangeProp,
    onBlur,
    className,
    classes: classesProp,
    slotProps,
    ...textFieldProps
  } = props;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(coordinateDecimalFieldClasses, classesProp);

  /** The value before any is given: 0 degrees, north or east. */
  const zero: Decimal = {
    degrees: 0,
    cardinal: direction === "lat" ? "N" : "E",
  };
  /**
   * Whether `value` controls the field, fixed at mount. A form library may
   * pass `undefined` before it has a value, so the prop's presence decides.
   */
  // eslint-disable-next-line react/hook-use-state -- never changes
  const [controlled] = useState(() => "value" in inProps);
  /** The value while uncontrolled. */
  const [uncontrolledValue, setUncontrolledValue] = useState(
    defaultValue ?? zero
  );
  /** The value: `value` when controlled, else the field's own. */
  const value = controlled ? (valueProp ?? zero) : uncontrolledValue;

  /**
   * Keeps an uncontrolled value and reports the change.
   *
   * @param event - The input's change event.
   * @param next - The new value.
   */
  const onChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    next: Decimal
  ) => {
    if (!controlled) setUncontrolledValue(next);
    onChangeProp?.(event, next);
  };

  /** The consumer's `htmlInput` slot props, when given as an object. */
  const htmlInputProps =
    typeof slotProps?.htmlInput === "object" ? slotProps.htmlInput : undefined;

  // Local, free-form text the user is actively editing. This lets the input
  // sit in "invalid but in-progress" states (e.g. "-", "", "-1.") without
  // being immediately overwritten by the controlled `value` prop.
  /** In-progress input text; may hold partial entries such as `-` or `1.`. */
  const [text, setText] = useState<string>(() => toDecimalDisplayString(value));

  // Keep local text in sync when the value changes from outside (e.g. reset,
  // programmatic update) rather than from the user's own typing.
  useEffect(() => {
    setText(toDecimalDisplayString(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value.degrees, value.cardinal]);

  /** Largest accepted absolute degrees: 90 for latitude, 180 for longitude. */
  const maxDegrees = direction === "lat" ? 90 : 180;

  /**
   * Filters input to signed-decimal text and emits a new value once the text
   * is a complete, in-range number.
   *
   * @param event - The input change event.
   */
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    /** Unvalidated text currently in the input. */
    const raw = event.target.value;

    // Only allow characters relevant to a signed decimal number. Anything
    // else is ignored (this also blocks letters, since type is now "text").
    if (!/^-?\d*\.?\d*$/.test(raw)) {
      return;
    }

    setText(raw);

    // Intermediate states like "", "-", "1.", "-." aren't complete numbers
    // yet - don't push them upstream, just let the user keep typing.
    if (raw === "" || raw === "-" || /[.-]$/.test(raw)) {
      return;
    }

    /** A leading minus maps to the south/west cardinal. */
    const isNegative = raw.startsWith("-");
    /** Cardinal derived from the sign and the field direction. */
    const cardinal: Cardinal =
      direction === "lat" ? (isNegative ? "S" : "N") : isNegative ? "W" : "E";

    /** Unsigned degrees parsed from the text; the sign lives in `cardinal`. */
    const degrees = Math.abs(Number(raw));
    if (Number.isNaN(degrees)) {
      return;
    }
    if (degrees > maxDegrees) {
      return;
    }

    onChange(event, {
      cardinal,
      degrees,
    });
  };

  /**
   * Restores the input text to the last valid value on blur.
   *
   * @param event - The blur event.
   */
  const handleBlur = (
    event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    // On blur, snap any incomplete/invalid text back to the last valid
    // value so the field never gets stuck showing "-" or "".
    setText(toDecimalDisplayString(value));
    onBlur?.(event);
  };

  return (
    <CoordinateDecimalFieldRoot
      {...textFieldProps}
      className={[classes.root, className].filter(Boolean).join(" ")}
      onBlur={handleBlur}
      onChange={handleChange}
      ref={ref}
      slotProps={{
        ...slotProps,
        htmlInput: {
          ...htmlInputProps,
          className: [classes.input, htmlInputProps?.className]
            .filter(Boolean)
            .join(" "),
          inputMode: "decimal",
        },
      }}
      type="text"
      value={text}
    />
  );
});

export default CoordinateDecimalField;
