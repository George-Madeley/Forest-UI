"use client";

/* eslint-disable react-hooks/refs */
import { Dispatch, SetStateAction, useCallback, useRef, useState } from "react";

import { Serializable, WidenBoolean } from "../../types/serializable";

/**
 * Return type of the `useStateWithHistory` hook.
 */
type UseStateWithHistoryReturn<T> = [
  /**
   * The state value
   */
  value: T,
  /**
   * Sets the state
   */
  set: Dispatch<SetStateAction<T>>,
  {
    /**
     * History stack
     */
    history: T[];
    /**
     * The index of the current state in the history stack
     */
    pointer: number;
    /**
     * Navigate backwards in the history stack. If the function cannot navigate
     * any further backwards in the history stack, the functions remains at the
     * current state in the stack.
     */
    back: () => void;
    /**
     * Navigate forward in the history stack. If the function cannot navigate
     * any further forwards in the history stack, the function remains at the
     * current state in the stack.
     */
    forward: () => void;
    /**
     * Navigate to the given index in the history stack. If the index is out of
     * range, the function will remain at the current state in the stack.
     * @param index - THe index to navigate to
     */
    go: (index: number) => void;
  },
];

/**
 * Allows a component to keep track of the state's history
 *
 * The hook creates two refs, one called historyRef that holds an array of the
 * state's history, and another called pointerRef that has the current pointer
 * of the history. It also creates three callback functions: set, back, and
 * forward. The set function is used to set the state, it works similarly to the
 * built-in setState function, but it also keeps track of the state's history by
 * adding the new value to the history array and updating the pointerRef. The
 * function can take a value or a callback function that receives the current
 * state as an argument. The function also ensures that the history array's
 * capacity is not exceeded by removing the oldest element.
 *
 * The back function navigates the previous state in history. It decrements the
 * pointerRef and updates the state with the earlier value of the history array.
 *
 * The forward function navigates the next state in history. It increments the
 * pointerRef and updates the state with the next value in the history array.
 *
 * The go function navigates a specific state in history. It sets the pointerRef
 * to the index passed as an argument and updates the state with the value at
 * that index in the history array.
 *
 * The state type is inferred from `defaultValue` the way `useState` infers
 * it, so `useStateWithHistory(0)` holds a `number`, not the literal `0`.
 *
 * @typeParam T - Type of the state.
 * @param defaultValue - Initial value of the state
 * @param capacity - An optional argument that sets the maximum number of states
 * that should be stored in history [default: 10].
 * @returns the value, the setter function, and methods to navigate the history.
 */
export default function useStateWithHistory<T>(
  defaultValue: T & Serializable,
  capacity?: number
): UseStateWithHistoryReturn<WidenBoolean<T>>;
/**
 * Implementation of the overloads above.
 *
 * @param defaultValue - See the overloads.
 * @param capacity - See the overloads.
 * @returns See the overloads.
 */
export default function useStateWithHistory<T extends Serializable>(
  defaultValue: T,
  capacity = 10
): UseStateWithHistoryReturn<T> {
  /**
   * Value state
   */
  const [value, setValue] = useState<T>(defaultValue);

  /**
   * History stack reference
   */
  const historyRef = useRef<T[]>([value]);

  /**
   * Pointer to the current state in the history stack
   */
  const pointerRef = useRef<number>(0);

  /**
   * Sets the state
   */
  const set = useCallback(
    (newValue: T | ((prev: T) => T)) => {
      /** Current value, kept in step with the state by every setter. */
      const prev = historyRef.current[pointerRef.current];
      /** New state, with function updaters applied to the previous value. */
      const resolvedValue: T =
        typeof newValue === "function" ? newValue(prev) : newValue;
      // Updated outside a state updater, which StrictMode would call twice.
      if (prev !== resolvedValue) {
        if (pointerRef.current < historyRef.current.length - 1) {
          historyRef.current.splice(pointerRef.current + 1);
        }
        historyRef.current.push(resolvedValue);

        while (historyRef.current.length > capacity) {
          historyRef.current.shift();
        }
        pointerRef.current = historyRef.current.length - 1;
      }
      setValue(resolvedValue);
    },
    [capacity]
  );

  /**
   * Navigate backwards in the history stack. If the function cannot navigate
   * any further backwards in the history stack, the functions remains at the
   * current state in the stack.
   */
  const back = useCallback(() => {
    if (pointerRef.current <= 0) return;
    pointerRef.current--;
    setValue(historyRef.current[pointerRef.current]);
  }, []);

  /**
   * Navigate forward in the history stack. If the function cannot navigate any
   * further forwards in the history stack, the function remains at the current
   * state in the stack.
   */
  const forward = useCallback(() => {
    if (pointerRef.current >= historyRef.current.length - 1) return;
    pointerRef.current++;
    setValue(historyRef.current[pointerRef.current]);
  }, []);

  /**
   * Navigate to the given index in the history stack. If the index is out of
   * range, the function will remain at the current state in the stack.
   */
  const go = useCallback((index: number) => {
    if (index < 0 || index > historyRef.current.length - 1) return;
    pointerRef.current = index;
    setValue(historyRef.current[pointerRef.current]);
  }, []);

  return [
    value,
    set,
    {
      history: historyRef.current,
      pointer: pointerRef.current,
      back,
      forward,
      go,
    },
  ];
}
