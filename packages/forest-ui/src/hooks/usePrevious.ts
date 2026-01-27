"use client";

/* eslint-disable react-hooks/refs */
import { useRef } from "react";

/**
 * Allows a component to keep track of the previous value of a variable. It uses
 * the built-in useRef hook so no re-renders.
 *
 * The hook takes in an argument value, which is the current value of the
 * variable. Then, it creates two refs, one called `currentRef`, which holds the
 * present value of the variable, and another called `previousRef`, which has
 * the previous value of the variable.
 *
 * The hook compares the current value with the previous value. If it's
 * different, it updates the `previousRef` with the current value and the
 * `currentRef` with the new value. Then it returns the `previousRef.current`.
 *
 * @param value - The starting value of `currentRef`
 * @returns The previous value of `currentRef`. Initially `undefined`
 */
export default function usePrevious<T>(value: T) {
  /**
   * Current value
   */
  const currentRef = useRef<T>(value);
  /**
   * Previous value
   */
  const previousRef = useRef<T | undefined>(undefined);

  /**
   * Update the values if `currentRef.current` does not equal `value`
   */
  if (currentRef.current !== value) {
    previousRef.current = currentRef.current;
    currentRef.current = value;
  }

  return previousRef.current;
}
