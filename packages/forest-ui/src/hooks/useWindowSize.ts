"use client";

import { useState } from "react";

import useEventListener from "./useEventListener";

/**
 * Allows a component to keep track of the current size of
 * the browser window.
 *
 * The hook creates an object called windowSize that contains the width and
 * height of the browser window and sets the initial state using the
 * `window.innerWidth` and `window.innerHeight` properties.
 *
 * It uses the useEventListener hook to add a resize event listener to the
 * window object and updates the state with the new width and height of the
 * window when the event occurs.
 *
 * @returns the windowSize object, which contains the current width and height
 * of the browser window.
 */
export default function useWindowSize() {
  /**
   * State value to store the window size
   */
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  /**
   * Subscribe the to `"resize"` event and update the state when the event is
   * triggered
   */
  useEventListener("resize", () => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
  });

  return windowSize;
}
