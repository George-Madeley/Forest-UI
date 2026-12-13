"use client";

import FormHelperText from "@mui/material/FormHelperText";
import InputAdornment from "@mui/material/InputAdornment";
import { styled, useThemeProps } from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { ChangeEvent, forwardRef, useEffect, useRef, useState } from "react";

import { mergeClasses } from "../../utils/classes";
import { Dms, isCardinalNegative } from "../../utils/coordinates";
import coordinateDmsFieldClasses, {
  CoordinateDMSFieldClasses,
} from "./coordinateDmsFieldClasses";

/**
 * Props for the DMS coordinate field.
 */
export interface CoordinateDmsFieldProps extends Omit<
  TextFieldProps,
  "onChange" | "value" | "defaultValue" | "classes"
> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<CoordinateDMSFieldClasses>;
  /**
   * Direction of the coordinate.
   */
  direction: "lat" | "lng";
  /**
   * The value, when controlled with `onChange`. Leave it out to let the field
   * keep its own value, starting from `defaultValue`; passing it, even as
   * `undefined`, makes the field controlled, as a form library may.
   */
  value?: Dms;
  /**
   * The starting value while uncontrolled.
   *
   * @defaultValue 0° north or east
   */
  defaultValue?: Dms;
  /**
   * Callback fired when the value changes.
   *
   * @param event - The change event of the subfield the user edited.
   * @param value - The updated DMS coordinate value.
   */
  onChange?: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    value: Dms
  ) => void;
  /**
   * Has no effect; the field always renders separate degree, minute and
   * second inputs.
   *
   * @deprecated Not implemented. It will be removed in the next major
   * release.
   */
  split?: boolean;
  /**
   * Spacing between split fields.
   */
  spacing?: number;
}

/**
 * Internal visual/computed state passed to styled slots.
 */
export interface CoordinateDmsFieldOwnerState {
  /**
   * Spacing between the split fields.
   */
  spacing?: number;
}

/**
 * Root stack for the DMS field.
 */
const CoordinateDmsFieldRoot = styled("div", {
  name: "ForestCoordinateDMSField",
  slot: "root",
})<{ ownerState: CoordinateDmsFieldOwnerState }>(({ ownerState, theme }) => ({
  display: "flex",
  gap: theme.spacing(ownerState.spacing ?? 1),
  flexDirection: "row",
}));

/**
 * Input element for DMS subfields.
 */
const CoordinateDmsFieldInput = styled(TextField, {
  name: "ForestCoordinateDMSField",
  slot: "input",
})({
  flex: 1,
});

/**
 * DMS coordinate input component. Seconds are whole numbers, so the
 * precision is about 30 m; fractional seconds in `value` are truncated for
 * display.
 *
 * @param props - The field props.
 * @returns A themed DMS input stack.
 */
export const CoordinateDmsField = forwardRef<
  HTMLDivElement,
  CoordinateDmsFieldProps
>(function CoordinateDmsField(inProps, ref) {
  /** Props merged with theme `defaultProps` for `ForestCoordinateDMSField`. */
  const props = useThemeProps({
    props: inProps,
    name: "ForestCoordinateDMSField",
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
  const classes = mergeClasses(coordinateDmsFieldClasses, classesProp);

  /** The value before any is given: 0 degrees, north or east. */
  const zero: Dms = {
    degrees: 0,
    minutes: 0,
    seconds: 0,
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
    next: Dms
  ) => {
    if (!controlled) setUncontrolledValue(next);
    onChangeProp?.(event, next);
  };

  /** The input class plus the consumer's `className`, for each subfield. */
  const inputClassName = [classes.input, textFieldProps.className]
    .filter(Boolean)
    .join(" ");

  /** Raw degrees input text; a leading "-" encodes an S/W cardinal. */
  const [degreesText, setDegreesText] = useState(
    () =>
      `${isCardinalNegative(value.cardinal) ? "-" : ""}${Math.floor(
        value.degrees
      )}`
  );
  /** Raw whole-minutes input text; may be "" mid-edit. */
  const [minutesText, setMinutesText] = useState(() =>
    String(Math.floor(value.minutes))
  );
  /** Raw whole-seconds input text; may be "" mid-edit. */
  const [secondsText, setSecondsText] = useState(() =>
    String(Math.floor(value.seconds))
  );

  /**
   * Stores the last value emitted by this component. This lets us distinguish
   * between a parent update caused by typing and an external parent update.
   */
  const lastEmittedValue = useRef<Dms>(value);

  /** Upper bound for absolute degrees: 90 for latitude, 180 for longitude. */
  const maxDegrees = direction === "lat" ? 90 : 180;

  /** Formats whole degrees with a "-" prefix for S/W cardinals. */
  const formatDegrees = (coordinate: Dms) =>
    `${isCardinalNegative(coordinate.cardinal) ? "-" : ""}${Math.floor(
      coordinate.degrees
    )}`;

  /** Formats minutes as a whole number. */
  const formatMinutes = (coordinate: Dms) =>
    String(Math.floor(coordinate.minutes));

  /** Formats seconds as a whole number; any fraction is truncated. */
  const formatSeconds = (coordinate: Dms) =>
    String(Math.floor(coordinate.seconds));

  /** Field-wise equality; `value` may be a new object on every render. */
  const valuesAreEqual = (left: Dms, right: Dms) =>
    left.degrees === right.degrees &&
    left.minutes === right.minutes &&
    left.seconds === right.seconds &&
    left.cardinal === right.cardinal;

  /**
   * Synchronise local input text when the value changes externally.
   *
   * Do not overwrite local text when the update was caused by this component.
   * This preserves intermediate values such as "-" and "".
   */
  useEffect(() => {
    if (valuesAreEqual(value, lastEmittedValue.current)) {
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDegreesText(formatDegrees(value));
    setMinutesText(formatMinutes(value));
    setSecondsText(formatSeconds(value));
    lastEmittedValue.current = value;
  }, [value]);

  /**
   * Records `nextValue` as self-emitted before calling `onChange`, so the sync
   * effect does not overwrite the text the user is typing.
   */
  const emitChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    nextValue: Dms
  ) => {
    lastEmittedValue.current = nextValue;
    onChange(event, nextValue);
  };

  /**
   * Accepts an optionally signed integer and emits it once it is within
   * `maxDegrees`; the sign sets the cardinal (S/W when negative). Reaching
   * `maxDegrees` resets the minutes and seconds to 0.
   */
  const handleDegreeChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    /** Unvalidated text from the degrees input. */
    const raw = event.target.value;

    // Allow intermediate values such as "", "-", and "12".
    if (!/^-?\d*$/.test(raw)) {
      return;
    }

    setDegreesText(raw);

    // The user is still entering a value.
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

    /** Whether the minutes and seconds must drop to 0 to stay within range. */
    const resetRest =
      degrees === maxDegrees && (value.minutes > 0 || value.seconds > 0);
    if (resetRest) {
      setMinutesText("0");
      setSecondsText("0");
    }

    emitChange(event, {
      ...value,
      cardinal:
        direction === "lat" ? (isNegative ? "S" : "N") : isNegative ? "W" : "E",
      degrees,
      ...(resetRest ? { minutes: 0, seconds: 0 } : {}),
    });
  };

  /**
   * Accepts digits only and emits whole minutes in [0, 60). Ignored when
   * degrees are already at `maxDegrees`.
   */
  const handleMinutesChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    /** Unvalidated text from the minutes input. */
    const raw = event.target.value;

    if (!/^\d*$/.test(raw)) {
      return;
    }

    setMinutesText(raw);

    // Allow the user to clear the field while editing.
    if (raw === "") {
      return;
    }

    /** Whole minutes parsed from `raw`. */
    const minutes = Math.floor(Number(raw));

    if (Number.isNaN(minutes) || minutes >= 60 || value.degrees >= maxDegrees) {
      return;
    }

    emitChange(event, {
      ...value,
      minutes,
    });
  };

  /**
   * Accepts digits only and emits whole seconds in [0, 60). Ignored when
   * degrees are already at `maxDegrees`.
   */
  const handleSecondsChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    /** Unvalidated text from the seconds input. */
    const raw = event.target.value;

    if (!/^\d*$/.test(raw)) {
      return;
    }

    setSecondsText(raw);

    // Allow the user to clear the field while editing.
    if (raw === "") {
      return;
    }

    /** Whole seconds parsed from `raw`. */
    const seconds = Math.floor(Number(raw));

    if (
      Number.isNaN(seconds) ||
      seconds >= 60 ||
      value.minutes >= 60 ||
      value.degrees >= maxDegrees
    ) {
      return;
    }

    emitChange(event, {
      ...value,
      seconds,
    });
  };

  /** Discards invalid or unemitted text by reformatting from `value`. */
  const restoreValue = () => {
    setDegreesText(formatDegrees(value));
    setMinutesText(formatMinutes(value));
    setSecondsText(formatSeconds(value));
  };

  /** Restores committed text on blur, then calls the caller's `onBlur`. */
  const handleBlur = (
    event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    restoreValue();
    onBlur?.(event);
  };

  return (
    <CoordinateDmsFieldRoot
      className={classes.root}
      ownerState={{ spacing }}
      ref={ref}
    >
      <CoordinateDmsFieldInput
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
      <CoordinateDmsFieldInput
        {...textFieldProps}
        className={inputClassName}
        id={id && `${id}-minutes`}
        label="Minutes"
        onBlur={handleBlur}
        onChange={handleMinutesChange}
        slotProps={{
          htmlInput: { inputMode: "numeric" },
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
      <CoordinateDmsFieldInput
        {...textFieldProps}
        className={inputClassName}
        id={id && `${id}-seconds`}
        label="Seconds"
        onBlur={handleBlur}
        onChange={handleSecondsChange}
        slotProps={{
          htmlInput: { inputMode: "numeric" },
          input: {
            endAdornment: (
              <InputAdornment position="end">&Prime;</InputAdornment>
            ),
          },
        }}
        sx={{ flex: 1, ...textFieldProps.sx }}
        type="text"
        value={secondsText}
      />
      {helperText && (
        <FormHelperText error={props.error}>{helperText}</FormHelperText>
      )}
    </CoordinateDmsFieldRoot>
  );
});

export default CoordinateDmsField;
