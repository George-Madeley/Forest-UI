"use client";

import { DependencyList, useCallback, useEffect, useRef } from "react";

import useTimeout from "./useTimeout";

/**
 * Type-safe way to represent a function with unknown parameters and return type
 */
type Fn<Args extends readonly unknown[], R> = (...args: Args) => R;

/**
 * The error message thrown. Exported so users can make a conditional comparison
 * in their catch function
 */
export const errorMessage =
  "Cannot call `usePreDebounce` return callback again if already called in the past given number of milliseconds";

/**
 * Calls the given function and prevents additional calls for a given amount of
 * time. If one of the dependencies changes, the timer is reset.
 * @param callback - the callback to call
 * @param delay - the amount of time to wait for
 * @param dependencies - the dependency array
 * @returns - The delayed function to call
 */
export default function usePreDebounce<Args extends readonly unknown[], R>(
  callback: Fn<Args, R>,
  delay: number,
  dependencies: DependencyList
): Fn<Args, R> {
  const active = useRef<boolean>(false);
  const { reset, clear } = useTimeout(() => (active.current = false), delay);

  const cb: Fn<Args, R> = useCallback(
    (...args) => {
      if (active.current) throw new Error(errorMessage);
      active.current = true;
      reset();
      return callback(...args);
    },
    // eslint-disable-next-line react-hooks/use-memo, react-hooks/exhaustive-deps
    [...dependencies, callback, reset, delay]
  );

  useEffect(reset, [...dependencies, reset]);

  useEffect(clear, [clear]);

  return cb;
}
