"use client";

import TextField, { TextFieldProps } from "@mui/material/TextField";
import { ChangeEvent, useCallback, useEffect, useState } from "react";

interface CoordinateDecimalFieldProps extends Omit<
  TextFieldProps,
  "onChange" | "value"
> {
  /**
   * The controlled value
   */
  value: number;
  /**
   * The callback to the onchange event
   * @param value - The newly entered value
   */
  onChange: (value: number) => void;
}

/**
 * Coordinate Decimal Field Component
 */
export function CoordinateDecimalField(props: CoordinateDecimalFieldProps) {
  const { value, onChange, ...textFieldProps } = props;

  /**
   * Internal raw input string - the source of truth for what user is typing
   */
  const [inputValue, setInputValue] = useState<string>(() => String(value));

  /**
   * Error flag if the entered value is in valid
   */
  const [hasError, setHasError] = useState<boolean>(false);

  /**
   * Sync internal state when external value changes
   * (but only if it's different from what we'd parse from current input)
   */
  useEffect(() => {
    // Check if current input matches the external value
    const currentParsedMatches = inputValue === String(value);

    // Only update if external value differs from what we have
    if (!currentParsedMatches) {
      const newInputValue = String(value);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInputValue(newInputValue);
      setHasError(false);
    }
  }, [value, inputValue]);

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const rawValue = event.target.value;

      setInputValue(rawValue);

      const newValue = Number(event.target.value);
      if (!Number.isNaN(newValue)) {
        setHasError(false);
        onChange(newValue);
      } else if (rawValue === "") {
        // Handle empty input - reset to default or keep error state
        setHasError(false);
      } else {
        setHasError(true);
      }
    },
    [onChange]
  );

  return (
    <TextField
      {...textFieldProps}
      error={hasError || textFieldProps.error}
      helperText={
        (hasError && "Needs to be a valid number") || textFieldProps.helperText
      }
      onChange={handleChange}
      value={inputValue}
    />
  );
}
