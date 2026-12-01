"use client";

import { DependencyList, useEffect } from "react";

import useTimeout from "../useTimeout";

/**
 * Calls a given function after a given amount of time. If one of the
 * dependencies changes, the timer is reset. A pending call is cancelled when
 * the component unmounts.
 *
 * @param callback - the callback to call after `delay` amount of time.
 * @param delay - the amount of time to wait for.
 * @param dependencies - The dependency array.
 */
export default function useDebounce(
  callback: () => unknown,
  delay: number,
  dependencies: DependencyList
) {
  /**
   * Timer controls; `reset` restarts the delay so `callback` fires only once
   * dependencies stop changing.
   */
  const { reset } = useTimeout(callback, delay);
  useEffect(reset, [...dependencies, reset]);
}
