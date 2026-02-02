"use client";

import { useCallback, useState } from "react";

import { Serializable } from "../types/serializable";

/**
 * Allows a component to keep track of a state value and validate the state
 * value on each change
 * @param initialValue - the initial value of the state
 * @param validator - a function that will be called with the new state value on
 * each state change. It should return a boolean indicating whether the state
 * value is valid
 * @returns The state value, the setter, and the validation flag
 */
export default function useStateValidation<T extends Serializable>(
  initialValue: T,
  validator: (t: T) => boolean = () => true
) {
  /**
   * The state value and internal setter
   */
  const [state, setState] = useState(initialValue);

  /**
   * Validation state. Used to represent if the state is valid or not
   */
  const [isValid, setIsValid] = useState(() => validator(state));

  /**
   * Sets the state of the value and validates the new state value.
   */
  const set = useCallback(
    (newValue: T | ((prev: T) => T)) => {
      let isValid = false;
      setState((prev) => {
        const value =
          typeof newValue === "function" ? newValue(prev) : newValue;
        isValid = validator(value);
        return value;
      });
      setIsValid(isValid);
    },
    [validator]
  );

  return [state, set, isValid] as const;
}
