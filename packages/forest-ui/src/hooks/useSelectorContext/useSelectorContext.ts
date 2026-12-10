"use client";

import { useCallback, useContext, useRef, useSyncExternalStore } from "react";

import { SelectorContext } from "../../contexts/createSelectorContext";

/**
 * Returns its argument.
 *
 * @param value - The value.
 * @returns The same value.
 */
const identity = <V>(value: V) => value;

/**
 * Reads a selector context's whole value, like React's `useContext`; the component re-renders whenever it changes.
 *
 * @param context - The context from `createSelectorContext`.
 * @returns The provider's value, or `undefined` outside the provider.
 */
export default function useSelectorContext<T>(
  context: SelectorContext<T>
): T | undefined;
/**
 * Reads a slice of a selector context's value; the component re-renders only when the slice changes.
 *
 * @param context - The context from `createSelectorContext`.
 * @param selector - Picks the slice from the value; not called outside the provider.
 * @param isEqual - Decides whether a new slice equals the last one, so the component keeps the last one and doesn't
 * re-render. Defaults to `Object.is`; pass a shallow comparison for a selector that builds a new object.
 * @returns The selected slice, or `undefined` outside the provider.
 */
export default function useSelectorContext<T, S>(
  context: SelectorContext<T>,
  selector: (value: T) => S,
  isEqual?: (a: S, b: S) => boolean
): S | undefined;
/**
 * Reads a selector context's value, or the slice `selector` picks, and re-renders only when it changes.
 *
 * @param context - The context from `createSelectorContext`.
 * @param selector - Picks the slice from the value; omit for the whole value.
 * @param isEqual - Decides whether a new slice equals the last one.
 * @returns The value or the selected slice, or `undefined` outside the provider.
 */
export default function useSelectorContext<T, S>(
  context: SelectorContext<T>,
  selector?: (value: T) => S,
  isEqual: (a: S, b: S) => boolean = Object.is
): S | undefined {
  /** The provider's store, or `null` outside the provider. */
  const store = useContext(context.storeContext);
  /** The selector to apply. */
  const select = (selector ?? identity) as (value: T) => S;
  /** The last value, selector and slice, so an unchanged value returns the same slice. */
  const cache = useRef<{
    value: T;
    select: (value: T) => S;
    selected: S;
  } | null>(null);

  /**
   * Selects the slice of the store's value, reusing the last one when nothing changed or it is equal.
   *
   * @returns The selected slice, or `undefined` outside the provider.
   */
  const getSnapshot = () => {
    if (!store) return undefined;
    /** The last snapshot. */
    const last = cache.current;
    /** The provider's latest value. */
    const value = store.get();
    if (last && Object.is(last.value, value) && last.select === select) {
      return last.selected;
    }
    /** The newly selected slice. */
    const next = select(value);
    /** The slice to keep: the last one if equal, so the component doesn't re-render. */
    const selected =
      last && isEqual(last.selected, next) ? last.selected : next;
    cache.current = { value, select, selected };
    return selected;
  };

  /**
   * Subscribes the component to the store, skipping notifications for a value it already rendered with.
   *
   * @param listener - Tells React to check the snapshot.
   * @returns Unsubscribes it.
   */
  const subscribe = useCallback(
    (listener: () => void) =>
      store
        ? store.subscribe(() => {
            // React records the rendered snapshot in a passive effect, after the
            // provider's layout effect notifies, so it would re-render again.
            if (!Object.is(cache.current?.value, store.get())) listener();
          })
        : () => {},
    [store]
  );

  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
