"use client";

import {
  DependencyList,
  EffectCallback,
  useCallback,
  useEffect,
  useRef,
} from "react";

/**
 * Runs the given callback function on component mount. Does no run again even
 * if the dependencies change.
 *
 * @param callback - the callback effect
 * @param dependencies - the callbacks dependency array
 * @return a reset function which, when called, allows the callback to be run
 * again the next time one of the dependencies changes.
 */
export default function useOnMount(
  callback: EffectCallback,
  dependencies?: DependencyList
) {
  /**
   * `true` until the effect has run once; `reset` sets it back to allow
   * another run.
   */
  const firstRenderRef = useRef(true);

  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return callback();
    }
    return;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  /**
   * Function to reset the onMount call back so that it can be run again the
   * next time a dependency changes
   */
  const reset = useCallback(() => (firstRenderRef.current = true), []);

  return reset;
}
