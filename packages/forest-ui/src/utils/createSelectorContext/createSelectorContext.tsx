"use client";

import {
  createContext,
  ReactElement,
  ReactNode,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

/** Holds the provider's latest value and notifies consumers when it changes. */
interface SelectorStore<T> {
  /** Gets the latest value. */
  get: () => T;
  /** Replaces the value without notifying, so consumers rendering in the same pass read it. */
  set: (value: T) => void;
  /** Calls every subscribed consumer. */
  notify: () => void;
  /** Subscribes a consumer; returns a function that unsubscribes it. */
  subscribe: (listener: () => void) => () => void;
}

/**
 * Creates a store for a selector context's value.
 *
 * @param initial - The first value.
 * @returns The store.
 */
function createStore<T>(initial: T): SelectorStore<T> {
  /** The latest value. */
  let value = initial;
  /** Callbacks of the subscribed consumers. */
  const listeners = new Set<() => void>();
  return {
    /**
     * Gets the latest value.
     *
     * @returns The value.
     */
    get: () => value,
    /**
     * Replaces the value without notifying.
     *
     * @param next - The new value.
     */
    set: (next) => {
      value = next;
    },
    /** Calls every subscribed consumer. */
    notify: () => {
      for (const listener of listeners) listener();
    },
    /**
     * Subscribes a consumer.
     *
     * @param listener - Called when the value changes.
     * @returns Unsubscribes it.
     */
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

/** Props of a selector context's provider. */
export interface SelectorProviderProps<T> {
  /** The value consumers select from. */
  value: T;
  /** The consumers. */
  children?: ReactNode;
}

/** Reads a selector context: the whole value, or a slice of it. */
export interface UseSelector<T> {
  /**
   * Reads the whole value; the component re-renders whenever it changes.
   *
   * @returns The provider's value.
   */
  (): T;
  /**
   * Reads a slice of the value; the component re-renders only when the slice changes.
   *
   * @param selector - Picks the slice from the value.
   * @param isEqual - Decides whether a new slice equals the last one, so the component keeps the last one and
   * doesn't re-render. Defaults to `Object.is`; pass a shallow comparison for a selector that builds a new object.
   * @returns The selected slice.
   */
  <S>(selector: (value: T) => S, isEqual?: (a: S, b: S) => boolean): S;
}

/** What {@link createSelectorContext} returns. */
export interface SelectorContext<T> {
  /** Provides the value to the components inside it. */
  Provider: (props: SelectorProviderProps<T>) => ReactElement;
  /** Reads the value, or a slice of it, in a component inside the provider. */
  useSelector: UseSelector<T>;
}

/**
 * Returns its argument.
 *
 * @param value - The value.
 * @returns The same value.
 */
const identity = <V,>(value: V) => value;

/**
 * Creates a context whose consumers select a slice of its value and re-render only when that slice changes, unlike
 * React's `useContext`, which re-renders every consumer on any change. Use it for a large, often-changing value, such
 * as a device's status, that many components each read a little of.
 *
 * @param name - The context's name, used in its display name and errors, e.g. `"Settings"` for
 * `useSettings` and `<SettingsProvider>`.
 * @returns The `Provider` component and the `useSelector` hook; rename them when destructuring.
 */
export function createSelectorContext<T>(name: string): SelectorContext<T> {
  /** Holds the provider's store. */
  const context = createContext<SelectorStore<T> | null>(null);
  context.displayName = name;

  /**
   * Provides the value to the components inside it.
   *
   * @param props - The value and the consumers.
   * @param props.value - The value consumers select from.
   * @param props.children - The consumers.
   * @returns The consumers inside the context.
   */
  function Provider({ value, children }: SelectorProviderProps<T>) {
    /** The store, kept for the provider's lifetime so the context value never changes. */
    // eslint-disable-next-line react/hook-use-state -- the store is never replaced
    const [store] = useState(() => createStore(value));
    // Set during render, not in an effect, so consumers rendering in this
    // same pass read the new value instead of the last one.
    store.set(value);
    useLayoutEffect(() => store.notify(), [store, value]);
    return <context.Provider value={store}>{children}</context.Provider>;
  }

  /**
   * Reads the value, or the slice `selector` picks, and re-renders only when it changes.
   *
   * @param selector - Picks the slice from the value; omit for the whole value.
   * @param isEqual - Decides whether a new slice equals the last one.
   * @returns The value or the selected slice.
   */
  function useSelector<S>(
    selector?: (value: T) => S,
    isEqual: (a: S, b: S) => boolean = Object.is
  ): S {
    /** The provider's store. */
    const store = useContext(context);
    if (store === null) {
      throw new Error(
        `\`use${name}\` can only be used in child components of \`<${name}Provider>\``
      );
    }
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
     * @returns The selected slice.
     */
    const getSnapshot = () => {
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
        store.subscribe(() => {
          // React records the rendered snapshot in a passive effect, after the
          // provider's layout effect notifies, so it would re-render again.
          if (!Object.is(cache.current?.value, store.get())) listener();
        }),
      [store]
    );

    return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  }

  return { Provider, useSelector: useSelector as UseSelector<T> };
}
