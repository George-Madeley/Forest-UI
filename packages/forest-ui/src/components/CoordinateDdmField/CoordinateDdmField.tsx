"use client";

import FormHelperText from "@mui/material/FormHelperText";
import InputAdornment from "@mui/material/InputAdornment";
import { styled, useThemeProps } from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { ChangeEvent, forwardRef, useEffect, useRef, useState } from "react";

import { Ddm, isCardinalNegative } from "../../utils/coordinates";

/**
 * Props for the DDM coordinate field.
 */
export interface CoordinateDdmFieldProps extends Omit<
  TextFieldProps,
  "onChange" | "value"
> {
  /**
   * The coordinate direction.
   */
  direction: "lat" | "lng";
  /**
   * Controlled DDM value.
   */
  value: Ddm;
  /**
   * Callback fired when the user changes the value.
   *
   * @param value - Updated DDM coordinate value.
   */
  onChange: (value: Ddm) => void;
  /**
   * Whether to split into two input fields.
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
  const props = useThemeProps({
    props: inProps,
    name: "ForestCoordinateDDMField",
  });

  const { direction, value, onChange, spacing, onBlur, ...textFieldProps } =
    props;

  const numberDecimals = 4;
  const multiplier = Math.pow(10, numberDecimals);

  const [degreesText, setDegreesText] = useState(
    () =>
      `${isCardinalNegative(value.cardinal) ? "-" : ""}${Math.floor(
        value.degrees
      )}`
  );
  const [minutesText, setMinutesText] = useState(() =>
    String(Math.floor(value.minutes * multiplier) / multiplier)
  );

  /**
   * Stores the last value emitted by this component. This prevents external
   * synchronisation from overwriting intermediate values such as "-", "",
   * or "12." while the user is typing.
   */
  const lastEmittedValue = useRef<Ddm>(value);

  const maxDegrees = direction === "lat" ? 90 : 180;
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

  const emitChange = (nextValue: Ddm) => {
    lastEmittedValue.current = nextValue;
    onChange(nextValue);
  };

  const handleDegreeChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const raw = event.target.value;

    // Permit intermediate values such as "", "-" and "12".
    if (!/^-?\d*$/.test(raw)) {
      return;
    }

    setDegreesText(raw);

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

    // Allows values such as "", "12", and "12." while typing.
    if (!/^\d*\.?\d*$/.test(raw)) {
      return;
    }

    setMinutesText(raw);

    if (raw === "" || raw.endsWith(".")) {
      return;
    }

    const minutes = Number(raw);

    if (Number.isNaN(minutes) || minutes >= 60 || value.degrees >= maxDegrees) {
      return;
    }

    const roundedMinutes = Math.floor(minutes * multiplier) / multiplier;

    emitChange({
      ...value,
      minutes: roundedMinutes,
    });
  };

  const restoreValue = () => {
    setDegreesText(
      `${isCardinalNegative(value.cardinal) ? "-" : ""}${Math.floor(
        value.degrees
      )}`
    );
    setMinutesText(String(Math.floor(value.minutes * multiplier) / multiplier));
  };

  const handleBlur = (
    event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    restoreValue();
    onBlur?.(event);
  };

  return (
    <CoordinateDdmFieldRoot ownerState={{ spacing }} ref={ref}>
      <CoordinateDdmFieldInput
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
      <CoordinateDdmFieldInput
        {...textFieldProps}
        inputMode="decimal"
        label="Decimal Minutes"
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
      {props.helperText && (
        <FormHelperText error={props.error}>{props.helperText}</FormHelperText>
      )}
    </CoordinateDdmFieldRoot>
  );
});

export default CoordinateDdmField;
