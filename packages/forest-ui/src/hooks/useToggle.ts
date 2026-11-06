"use client";

import { useCallback, useState } from "react";

/**
 * Provides a boolean toggle state.
 *
 * @param initialValue - the initial value of the state
 * @returns the value and the toggle function.
 */
export default function useToggle(initialValue: boolean) {
  /** Current toggle state. */
  const [value, setValue] = useState<boolean>(initialValue);

  /**
   * Toggle the boolean state from `true` to `false` and vice versa. If a value
   * is defined, it will use the given value. Stable across renders.
   */
  const toggleValue = useCallback(
    (value?: boolean) =>
      setValue((prev) => (typeof value !== "boolean" ? !prev : value)),
    []
  );

  return [value, toggleValue] as const;
}
