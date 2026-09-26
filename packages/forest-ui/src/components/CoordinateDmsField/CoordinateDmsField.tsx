"use client";

import FormHelperText from "@mui/material/FormHelperText";
import InputAdornment from "@mui/material/InputAdornment";
import { styled, useThemeProps } from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { ChangeEvent, forwardRef, useEffect, useRef, useState } from "react";

import { Dms, isCardinalNegative } from "../../utils/coordinates";

/**
 * Props for the DMS coordinate field.
 */
export interface CoordinateDmsFieldProps extends Omit<
  TextFieldProps,
  "onChange" | "value"
> {
  /**
   * Direction of the coordinate.
   */
  direction: "lat" | "lng";
  /**
   * Controlled DMS value.
   */
  value: Dms;
  /**
   * Callback fired when the value changes.
   *
   * @param value - The updated DMS coordinate value.
   */
  onChange: (value: Dms) => void;
  /**
   * Whether to split the field into separate degree/minute/second inputs.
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
 * DMS coordinate input component.
 *
 * @param props - The field props.
 * @returns A themed DMS input stack.
 */
export const CoordinateDmsField = forwardRef<
  HTMLDivElement,
  CoordinateDmsFieldProps
>(function CoordinateDmsField(inProps, ref) {
  const props = useThemeProps({
    props: inProps,
    name: "ForestCoordinateDMSField",
  });

  const { direction, value, onChange, spacing, onBlur, ...textFieldProps } =
    props;

  const [degreesText, setDegreesText] = useState(
    () =>
      `${isCardinalNegative(value.cardinal) ? "-" : ""}${Math.floor(
        value.degrees
      )}`
  );
  const [minutesText, setMinutesText] = useState(() =>
    String(Math.floor(value.minutes))
  );
  const [secondsText, setSecondsText] = useState(() =>
    String(Math.floor(value.seconds))
  );

  /**
   * Stores the last value emitted by this component. This lets us distinguish
   * between a parent update caused by typing and an external parent update.
   */
  const lastEmittedValue = useRef<Dms>(value);

  const maxDegrees = direction === "lat" ? 90 : 180;

  const formatDegrees = (coordinate: Dms) =>
    `${isCardinalNegative(coordinate.cardinal) ? "-" : ""}${Math.floor(
      coordinate.degrees
    )}`;

  const formatMinutes = (coordinate: Dms) =>
    String(Math.floor(coordinate.minutes));

  const formatSeconds = (coordinate: Dms) =>
    String(Math.floor(coordinate.seconds));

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

  const emitChange = (nextValue: Dms) => {
    lastEmittedValue.current = nextValue;
    onChange(nextValue);
  };

  const handleDegreeChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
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

    const isNegative = raw.startsWith("-");
    const degrees = Math.abs(Number(raw));

    if (Number.isNaN(degrees) || degrees > maxDegrees) {
      return;
    }

    emitChange({
      ...value,
      cardinal:
        direction === "lat" ? (isNegative ? "S" : "N") : isNegative ? "W" : "E",
      degrees,
    });
  };

  const handleMinutesChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const raw = event.target.value;

    if (!/^\d*$/.test(raw)) {
      return;
    }

    setMinutesText(raw);

    // Allow the user to clear the field while editing.
    if (raw === "") {
      return;
    }

    const minutes = Math.floor(Number(raw));

    if (Number.isNaN(minutes) || minutes >= 60 || value.degrees >= maxDegrees) {
      return;
    }

    emitChange({
      ...value,
      minutes,
    });
  };

  const handleSecondsChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const raw = event.target.value;

    if (!/^\d*$/.test(raw)) {
      return;
    }

    setSecondsText(raw);

    // Allow the user to clear the field while editing.
    if (raw === "") {
      return;
    }

    const seconds = Math.floor(Number(raw));

    if (
      Number.isNaN(seconds) ||
      seconds >= 60 ||
      value.minutes >= 60 ||
      value.degrees >= maxDegrees
    ) {
      return;
    }

    emitChange({
      ...value,
      seconds,
    });
  };

  const restoreValue = () => {
    setDegreesText(formatDegrees(value));
    setMinutesText(formatMinutes(value));
    setSecondsText(formatSeconds(value));
  };

  const handleBlur = (
    event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    restoreValue();
    onBlur?.(event);
  };

  return (
    <CoordinateDmsFieldRoot ownerState={{ spacing }} ref={ref}>
      <CoordinateDmsFieldInput
        {...textFieldProps}
        inputMode="numeric"
        label="Degrees"
        onBlur={handleBlur}
        onChange={handleDegreeChange}
        slotProps={{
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
        inputMode="numeric"
        label="Minutes"
        onBlur={handleBlur}
        onChange={handleMinutesChange}
        slotProps={{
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
        inputMode="numeric"
        label="Seconds"
        onBlur={handleBlur}
        onChange={handleSecondsChange}
        slotProps={{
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
      {props.helperText && (
        <FormHelperText error={props.error}>{props.helperText}</FormHelperText>
      )}
    </CoordinateDmsFieldRoot>
  );
});

export default CoordinateDmsField;
