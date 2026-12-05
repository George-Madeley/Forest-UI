"use client";

import { useCallback, useState } from "react";

/**
 * Value returned by {@link useArray}: the array state plus immutable update helpers.
 *
 * @typeParam S - Type of the array elements.
 */
interface UseArrayReturn<S> {
  /**
   * the current array state
   */
  array: S[];
  /**
   * A function that allows you to set the array state to a new value
   * @param value - The value of the new state
   */
  set: (value: S[] | ((prevState: S[]) => S[])) => void;
  /**
   * A function that will enable you to add an element to the end of the array
   * @param element - The value to push to the back of the array
   */
  push: (element: S) => void;
  /**
   * A function that allows you to filter the array by passing a callback
   * function
   * @param callback - THe filter function
   */
  filter: (callback: (value: S, index: number, array: S[]) => unknown) => void;
  /**
   * A function that will enable you to update an element at a specific index of
   * the array. An index outside the array leaves it unchanged.
   * @param index - The index of the element to update.
   * @param newElement - The new value;
   */
  update: (index: number, newElement: S) => void;
  /**
   * A function that will allow you to remove an element to a particular index
   * of the array. An index outside the array leaves it unchanged.
   * @param index - The index of the element to remove
   */
  remove: (index: number) => void;
  /**
   * A function that will enable you to clear the array.
   */
  clear: () => void;
}

/**
 * Hook to manage an array state. Provides methods to change the state in a
 * immutable manner
 * @param initialState - The default value
 * @returns The array state and method to mutate the state
 */
export default function useArray<S>(
  initialState: S[] | (() => S[])
): UseArrayReturn<S> {
  /** Array state and its raw setter, exposed as `set`. */
  const [array, setArray] = useState(initialState);

  /** Appends `element` to the end of the array. */
  const push = useCallback((element: S) => {
    setArray((a) => [...a, element]);
  }, []);

  /** Keeps only the elements for which `callback` returns a truthy value. */
  const filter = useCallback((callback: Parameters<S[]["filter"]>[0]) => {
    setArray((a) => a.filter(callback));
  }, []);

  /**
   * Replaces the element at `index` with `newElement`; the length is unchanged.
   */
  const update = useCallback((index: number, newElement: S) => {
    setArray((a) =>
      index < 0 || index >= a.length ? a : a.with(index, newElement)
    );
  }, []);

  /** Removes the element at `index`, shifting later elements down. */
  const remove = useCallback((index: number) => {
    setArray((a) =>
      index < 0 || index >= a.length ? a : a.toSpliced(index, 1)
    );
  }, []);

  /** Empties the array. */
  const clear = useCallback(() => {
    setArray([]);
  }, []);

  return { array, set: setArray, push, filter, update, remove, clear };
}
