"use client";

import { useMemo, useSyncExternalStore } from "react";

/**
 * Subscribes to the window's `"resize"` event.
 *
 * @param onChange - Called whenever the window is resized.
 * @returns A function that unsubscribes.
 */
function subscribe(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

/**
 * Allows a component to keep track of the current size of the browser window.
 *
 * The size updates whenever the window is resized. During server rendering,
 * and while the page hydrates, there is no window, so the width and height are
 * `0`; the real size follows immediately after hydration.
 *
 * @returns the windowSize object, which contains the current width and height
 * of the browser window.
 */
export default function useWindowSize() {
  /** Current window width. */
  const width = useSyncExternalStore(
    subscribe,
    () => window.innerWidth,
    () => 0
  );
  /** Current window height. */
  const height = useSyncExternalStore(
    subscribe,
    () => window.innerHeight,
    () => 0
  );

  return useMemo(() => ({ width, height }), [width, height]);
}
