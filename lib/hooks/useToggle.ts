import { useState } from "react";

/**
 * Provides a boolean toggle state.
 *
 * @param initialValue - the initial value of the state
 * @returns the value and the toggle function.
 */
export default function useToggle(initialValue: boolean) {
  const [value, setValue] = useState<boolean>(initialValue);

  /**
   * Toggle the boolean state from `true` to `false` and vice versa.
   */
  function toggleValue() {
    setValue((prev) => (value === undefined ? !prev : value));
  }

  return [value, toggleValue] as const;
}
