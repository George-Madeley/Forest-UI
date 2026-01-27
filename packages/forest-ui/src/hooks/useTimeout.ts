"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Calls a given callback after a given period of time has passed
 *
 * @param callback - the callback to call
 * @param delay - the time to wait for
 * @returns reset and clear functions
 */
export default function useTimeout(callback: () => unknown, delay: number) {
  const callbackRef = useRef<() => unknown>(callback);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Updates the callback references anytime the given callback changes
   */
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  /**
   * Sets the timeout
   */
  const set = useCallback(() => {
    timeoutRef.current = setTimeout(() => callbackRef.current(), delay);
  }, [delay]);

  /**
   * Clears the timeout
   */
  const clear = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
    }
  }, []);

  /**
   * starts the timeout anytime the delay period changes
   */
  useEffect(() => {
    set();
    return clear;
  }, [delay, set, clear]);

  /**
   * Resets the timeout
   */
  const reset = useCallback(() => {
    clear();
    set();
  }, [clear, set]);

  return { reset, clear } as const;
}
