"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Calls a given callback after a given period of time has passed. A pending
 * timeout is cleared when the component unmounts.
 *
 * @param callback - the callback to call
 * @param delay - the time to wait for
 * @returns reset and clear functions
 */
export default function useTimeout(callback: () => unknown, delay: number) {
  /**
   * Latest callback, read when the timer fires so a changed callback does not
   * restart it.
   */
  const callbackRef = useRef<() => unknown>(callback);
  /** Id of the pending timeout, or `null` before the first `set`. */
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => clear, [clear]);

  /**
   * Resets the timeout
   */
  const reset = useCallback(() => {
    clear();
    set();
  }, [clear, set]);

  return { reset, clear } as const;
}
