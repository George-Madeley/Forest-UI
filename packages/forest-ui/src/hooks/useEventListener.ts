"use client";

import { useEffect, useRef } from "react";

/**
 * Allows a component to add an event listener to a specific DOM element and
 * execute a callback function when the event occurs.
 *
 * It also creates a ref called callbackRef to store the current callback
 * function.
 *
 * The useEffect hook is used to set up the event listener when the component
 * mounts and to remove the event listener when the component unmounts. It also
 * updates the callback ref when the callback function changes.
 *
 * @param eventType - A string representing the type of event to listen for,
 * such as "click" or "keydown"
 * @param callback - A function that represents the action to be taken when the
 * event occurs.
 * @param options - Events options to pass to the event listener
 */
export default function useEventListener<K extends keyof WindowEventMap>(
  eventType: K,
  callback: (event: WindowEventMap[K]) => unknown,
  options?: boolean | EventListenerOptions
) {
  /**
   * Reference to the callback
   */
  const callbackRef = useRef(callback);

  /**
   * Keeps the reference to the callback up-to-date with the passed callback
   */
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  /**
   * Subscribers and removes the event listener to and from the event
   * respectively
   */
  useEffect(() => {
    /**
     * Stable listener that forwards to the latest callback, so the listener
     * does not need re-attaching when the callback changes.
     */
    const handler = (event: WindowEventMap[K]) => callbackRef.current(event);
    window.addEventListener(eventType, handler, options);
    return () => window.removeEventListener(eventType, handler, options);
  }, [eventType, options]);
}
