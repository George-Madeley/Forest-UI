"use client";

import FormHelperText from "@mui/material/FormHelperText";
import InputAdornment from "@mui/material/InputAdornment";
import { styled, useThemeProps } from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import {
  ChangeEvent,
  ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import visuallyHidden from "../../styles/visuallyHidden";
import { mergeClasses } from "../../utils/classes";
import { Dms, isCardinalNegative } from "../../utils/coordinates";
import coordinateDmsFieldClasses, {
  CoordinateDMSFieldClasses,
} from "./coordinateDmsFieldClasses";

/** Text of `CoordinateDmsField`, for translation. */
export interface CoordinateDmsFieldLabels {
  /** Label of the degrees subfield. */
  degrees: string;
  /** Label of the minutes subfield. */
  minutes: string;
  /** Label of the seconds subfield. */
  seconds: string;
}

/** Default text of `CoordinateDmsField`. */
export const defaultCoordinateDmsFieldLabels: CoordinateDmsFieldLabels = {
  degrees: "Degrees",
  minutes: "Minutes",
  seconds: "Seconds",
};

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
   * Spacing between the split fields.
   */
  spacing?: number;
  /**
   * Names the subfields as a group, e.g. "Latitude", and prefixes each
   * subfield's accessible name with it, e.g. "Latitude Degrees". It isn't
   * shown: the subfields show their own `labels`.
   */
  label?: TextFieldProps["label"];
  /** Replaces the subfields' labels. */
  labels?: Partial<CoordinateDmsFieldLabels>;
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

/** The group's name, for screen readers only. */
const CoordinateDmsFieldGroupLabel = styled("span")(visuallyHidden);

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
 * @param inProps - The field props.
 * @returns A themed DMS input stack.
 */
export function CoordinateDmsField(inProps: CoordinateDmsFieldProps) {
  /** Props merged with theme `defaultProps` for `ForestCoordinateDMSField`. */
  const themedProps = useThemeProps({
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
    ref,
    helperText,
    id,
    label,
    labels: labelsProp,
    slotProps,
    classes: classesProp,
    ...textFieldProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(coordinateDmsFieldClasses, classesProp);
  /** The subfields' labels, with the consumer's replacements. */
  const labels = { ...defaultCoordinateDmsFieldLabels, ...labelsProp };

  /** Generated id, used when the consumer passes none. */
  const generatedId = useId();
  /** The prefix of the subfields' ids. */
  const baseId = id ?? generatedId;
  /** The hidden group name's id. */
  const groupLabelId = label ? `${baseId}-label` : undefined;
  /** The helper text's id. */
  const helperTextId = helperText ? `${baseId}-helper-text` : undefined;
  /**
   * The slot props of a subfield: the consumer's, with the `<input>` named by
   * the group and its own label and described by the helper text, and the
   * unit shown at the end.
   *
   * @param part - The subfield, which suffixes its id.
   * @param inputMode - The virtual keyboard to show.
   * @param unit - The unit's symbol.
   * @returns The slot props.
   */
  const subfieldSlotProps = (
    part: keyof CoordinateDmsFieldLabels,
    inputMode: "numeric" | "decimal",
    unit: ReactNode
  ): TextFieldProps["slotProps"] => ({
    ...slotProps,
    /**
     * Adds the names and description to the consumer's `<input>` props.
     *
     * @param ownerState - The text field's state.
     * @returns The `<input>` props.
     */
    htmlInput: (ownerState) => {
      /** The consumer's `htmlInput` slot props. */
      const own =
        typeof slotProps?.htmlInput === "function"
          ? slotProps.htmlInput(ownerState)
          : slotProps?.htmlInput;
      return {
        ...own,
        inputMode,
        "aria-labelledby": groupLabelId
          ? `${groupLabelId} ${baseId}-${part}-label`
          : own?.["aria-labelledby"],
        "aria-describedby":
          [own?.["aria-describedby"], helperTextId].filter(Boolean).join(" ") ||
          undefined,
      };
    },
    /**
     * Adds the unit to the consumer's input props.
     *
     * @param ownerState - The text field's state.
     * @returns The input's props.
     */
    input: (ownerState) => ({
      ...(typeof slotProps?.input === "function"
        ? slotProps.input(ownerState)
        : slotProps?.input),
      endAdornment: <InputAdornment position="end">{unit}</InputAdornment>,
    }),
  });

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
      aria-labelledby={groupLabelId}
      className={classes.root}
      ownerState={{ spacing }}
      ref={ref}
      role={label ? "group" : undefined}
    >
      {label && (
        <CoordinateDmsFieldGroupLabel id={groupLabelId}>
          {label}
        </CoordinateDmsFieldGroupLabel>
      )}
      <CoordinateDmsFieldInput
        {...textFieldProps}
        className={inputClassName}
        id={`${baseId}-degrees`}
        label={labels.degrees}
        onBlur={handleBlur}
        onChange={handleDegreeChange}
        slotProps={subfieldSlotProps("degrees", "numeric", "\u00b0")}
        sx={{ flex: 1, ...textFieldProps.sx }}
        type="text"
        value={degreesText}
      />
      <CoordinateDmsFieldInput
        {...textFieldProps}
        className={inputClassName}
        id={`${baseId}-minutes`}
        label={labels.minutes}
        onBlur={handleBlur}
        onChange={handleMinutesChange}
        slotProps={subfieldSlotProps("minutes", "numeric", "\u2032")}
        sx={{ flex: 1, ...textFieldProps.sx }}
        type="text"
        value={minutesText}
      />
      <CoordinateDmsFieldInput
        {...textFieldProps}
        className={inputClassName}
        id={`${baseId}-seconds`}
        label={labels.seconds}
        onBlur={handleBlur}
        onChange={handleSecondsChange}
        slotProps={subfieldSlotProps("seconds", "numeric", "\u2033")}
        sx={{ flex: 1, ...textFieldProps.sx }}
        type="text"
        value={secondsText}
      />
      {helperText && (
        <FormHelperText error={themedProps.error} id={helperTextId}>
          {helperText}
        </FormHelperText>
      )}
    </CoordinateDmsFieldRoot>
  );
}

export default CoordinateDmsField;
