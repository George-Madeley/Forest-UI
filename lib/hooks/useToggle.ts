import { useState } from "react";

/**
 * Provides a boolean toggle state.
 *
 * @param initialValue - the initial value of the state
 * @returns the value and the toggle function.
 */
export function useToggle(initialValue: boolean) {
  const [value, setValue] = useState<boolean>(initialValue);

  /**
   * Toggle the boolean state from `true` to `false` and vice versa. If `value`
   * is given, sets the state to the given boolean value.
   *
   * @param value - (optional) Value to set the state
   */
  function toggleValue(value?: boolean) {
    setValue((prev) => (value === undefined ? !prev : value));
  }

  return [value, toggleValue] as const;
}
