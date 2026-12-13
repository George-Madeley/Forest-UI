"use client";

import FormHelperText from "@mui/material/FormHelperText";
import InputAdornment from "@mui/material/InputAdornment";
import { styled, useThemeProps } from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { ChangeEvent, forwardRef, useEffect, useRef, useState } from "react";

import { mergeClasses } from "../../utils/classes";
import { Ddm, isCardinalNegative } from "../../utils/coordinates";
import coordinateDdmFieldClasses, {
  CoordinateDDMFieldClasses,
} from "./coordinateDdmFieldClasses";

/**
 * Props for the DDM coordinate field.
 */
export interface CoordinateDdmFieldProps extends Omit<
  TextFieldProps,
  "onChange" | "value" | "defaultValue" | "classes"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<CoordinateDDMFieldClasses>;
  /**
   * The coordinate direction.
   */
  direction: "lat" | "lng";
  /**
   * The value, when controlled with `onChange`. Leave it out to let the field
   * keep its own value, starting from `defaultValue`; passing it, even as
   * `undefined`, makes the field controlled, as a form library may.
   */
  value?: Ddm;
  /**
   * The starting value while uncontrolled.
   *
   * @defaultValue 0° north or east
   */
  defaultValue?: Ddm;
  /**
   * Callback fired when the user changes the value.
   *
   * @param event - The change event of the subfield the user edited.
   * @param value - Updated DDM coordinate value.
   */
  onChange?: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    value: Ddm
  ) => void;
  /**
   * Has no effect; the field always renders separate degree and minute
   * inputs.
   *
   * @deprecated Not implemented. It will be removed in the next major
   * release.
   */
  split?: boolean;
  /**
   * Spacing between the split fields.
   */
  spacing?: number;
}

/**
 * Internal visual/computed state passed to styled slots.
 */
export interface CoordinateDdmFieldOwnerState {
  /**
   * Spacing between the split fields.
   */
  spacing?: number;
}

/**
 * Root container for the DDM field.
 */
const CoordinateDdmFieldRoot = styled("div", {
  name: "ForestCoordinateDDMField",
  slot: "root",
})<{ ownerState: CoordinateDdmFieldOwnerState }>(({ ownerState, theme }) => ({
  display: "flex",
  gap: theme.spacing(ownerState.spacing ?? 1),
  flexDirection: "row",
}));

/**
 * Styled input used for the DDM degree/minutes text fields.
 */
const CoordinateDdmFieldInput = styled(TextField, {
  name: "ForestCoordinateDDMField",
  slot: "input",
})({
  flex: 1,
});

/**
 * DDM coordinate input component.
 *
 * @param props - The field props.
 * @returns The themed DDM input stack.
 */
export const CoordinateDdmField = forwardRef<
  HTMLDivElement,
  CoordinateDdmFieldProps
>(function CoordinateDdmField(inProps, ref) {
  /** Props merged with theme `defaultProps` for `ForestCoordinateDDMField`. */
  const props = useThemeProps({
    props: inProps,
    name: "ForestCoordinateDDMField",
  });

  /** Remaining `TextField` props are forwarded to every subfield. */
  const {
    direction,
    value: valueProp,
    defaultValue,
    onChange: onChangeProp,
    spacing,
    onBlur,
    helperText,
    id,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept off the DOM
    split,
    classes: classesProp,
    ...textFieldProps
  } = props;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(coordinateDdmFieldClasses, classesProp);

  /** The value before any is given: 0 degrees, north or east. */
  const zero: Ddm = {
    degrees: 0,
    minutes: 0,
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
   * @param event - The change event of the edited subfield.
   * @param next - The new value.
   */
  const onChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    next: Ddm
  ) => {
    if (!controlled) setUncontrolledValue(next);
    onChangeProp?.(event, next);
  };

  /** The input class plus the consumer's `className`, for each subfield. */
  const inputClassName = [classes.input, textFieldProps.className]
    .filter(Boolean)
    .join(" ");

  /** Decimal places kept for minutes; extra digits are truncated. */
  const numberDecimals = 4;
  /** Scale factor (10^`numberDecimals`) used to truncate minutes. */
  const multiplier = Math.pow(10, numberDecimals);

  /** Raw degrees input text; a leading "-" encodes an S/W cardinal. */
  const [degreesText, setDegreesText] = useState(
    () =>
      `${isCardinalNegative(value.cardinal) ? "-" : ""}${Math.floor(
        value.degrees
      )}`
  );
  /** Raw decimal-minutes input text; may be "" or "12." mid-edit. */
  const [minutesText, setMinutesText] = useState(() =>
    String(Math.floor(value.minutes * multiplier) / multiplier)
  );

  /**
   * Stores the last value emitted by this component. This prevents external
   * synchronisation from overwriting intermediate values such as "-", "",
   * or "12." while the user is typing.
   */
  const lastEmittedValue = useRef<Ddm>(value);

  /** Upper bound for absolute degrees: 90 for latitude, 180 for longitude. */
  const maxDegrees = direction === "lat" ? 90 : 180;
  /** Field-wise equality; `value` may be a new object on every render. */
  const valuesAreEqual = (left: Ddm, right: Ddm) =>
    left.degrees === right.degrees &&
    left.minutes === right.minutes &&
    left.cardinal === right.cardinal;

  /**
   * Synchronise local text when the value changes externally.
   */
  useEffect(() => {
    if (valuesAreEqual(value, lastEmittedValue.current)) {
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDegreesText(
      `${isCardinalNegative(value.cardinal) ? "-" : ""}${Math.floor(
        value.degrees
      )}`
    );
    setMinutesText(String(Math.floor(value.minutes * multiplier) / multiplier));
    lastEmittedValue.current = value;
  }, [multiplier, value]);

  /**
   * Records `nextValue` as self-emitted before calling `onChange`, so the sync
   * effect does not overwrite the text the user is typing.
   */
  const emitChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    nextValue: Ddm
  ) => {
    lastEmittedValue.current = nextValue;
    onChange(event, nextValue);
  };

  /**
   * Accepts an optionally signed integer and emits it once it is within
   * `maxDegrees`; the sign sets the cardinal (S/W when negative). Reaching
   * `maxDegrees` resets the minutes to 0.
   */
  const handleDegreeChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    /** Unvalidated text from the degrees input. */
    const raw = event.target.value;

    // Permit intermediate values such as "", "-" and "12".
    if (!/^-?\d*$/.test(raw)) {
      return;
    }

    setDegreesText(raw);

    if (raw === "" || raw === "-") {
      return;
    }

    /** Whether the user entered a southern/western coordinate. */
    const isNegative = raw.startsWith("-");
    /** Absolute degrees; the sign is carried by the cardinal instead. */
    const degrees = Math.abs(Number(raw));

    if (Number.isNaN(degrees) || degrees > maxDegrees) {
      return;
    }

    /** Whether the minutes must drop to 0 to stay within range. */
    const resetMinutes = degrees === maxDegrees && value.minutes > 0;
    if (resetMinutes) setMinutesText("0");

    emitChange(event, {
      ...value,
      cardinal:
        direction === "lat" ? (isNegative ? "S" : "N") : isNegative ? "W" : "E",
      degrees,
      minutes: resetMinutes ? 0 : value.minutes,
    });
  };

  /**
   * Accepts an unsigned decimal and emits minutes in [0, 60), truncated to
   * `numberDecimals` places. Ignored when degrees are already at `maxDegrees`.
   */
  const handleMinutesChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    /** Unvalidated text from the decimal minutes input. */
    const raw = event.target.value;

    // Allows values such as "", "12", and "12." while typing.
    if (!/^\d*\.?\d*$/.test(raw)) {
      return;
    }

    setMinutesText(raw);

    if (raw === "" || raw.endsWith(".")) {
      return;
    }

    /** Decimal minutes parsed from `raw`, before truncation. */
    const minutes = Number(raw);

    if (Number.isNaN(minutes) || minutes >= 60 || value.degrees >= maxDegrees) {
      return;
    }

    /** Minutes truncated to `numberDecimals` places. */
    const roundedMinutes = Math.floor(minutes * multiplier) / multiplier;

    emitChange(event, {
      ...value,
      minutes: roundedMinutes,
    });
  };

  /** Discards invalid or unemitted text by reformatting from `value`. */
  const restoreValue = () => {
    setDegreesText(
      `${isCardinalNegative(value.cardinal) ? "-" : ""}${Math.floor(
        value.degrees
      )}`
    );
    setMinutesText(String(Math.floor(value.minutes * multiplier) / multiplier));
  };

  /** Restores committed text on blur, then calls the caller's `onBlur`. */
  const handleBlur = (
    event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    restoreValue();
    onBlur?.(event);
  };

  return (
    <CoordinateDdmFieldRoot
      className={classes.root}
      ownerState={{ spacing }}
      ref={ref}
    >
      <CoordinateDdmFieldInput
        {...textFieldProps}
        className={inputClassName}
        id={id && `${id}-degrees`}
        label="Degrees"
        onBlur={handleBlur}
        onChange={handleDegreeChange}
        slotProps={{
          htmlInput: { inputMode: "numeric" },
          input: {
            endAdornment: <InputAdornment position="end">&deg;</InputAdornment>,
          },
        }}
        sx={{ flex: 1, ...textFieldProps.sx }}
        type="text"
        value={degreesText}
      />
      <CoordinateDdmFieldInput
        {...textFieldProps}
        className={inputClassName}
        id={id && `${id}-minutes`}
        label="Decimal Minutes"
        onBlur={handleBlur}
        onChange={handleMinutesChange}
        slotProps={{
          htmlInput: { inputMode: "decimal" },
          input: {
            endAdornment: (
              <InputAdornment position="end">&prime;</InputAdornment>
            ),
          },
        }}
        sx={{ flex: 1, ...textFieldProps.sx }}
        type="text"
        value={minutesText}
      />
      {helperText && (
        <FormHelperText error={props.error}>{helperText}</FormHelperText>
      )}
    </CoordinateDdmFieldRoot>
  );
});

export default CoordinateDdmField;
