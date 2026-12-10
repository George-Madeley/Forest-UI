"use client";

import {
  Context,
  createContext,
  ReactElement,
  ReactNode,
  useLayoutEffect,
  useState,
} from "react";

/**
 * Holds a selector context provider's latest value and notifies its consumers
 * when it changes.
 */
export interface SelectorStore<T> {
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

/** What {@link createSelectorContext} returns; read it with `useSelectorContext`. */
export interface SelectorContext<T> {
  /** Provides the value to the components inside it. */
  Provider: (props: SelectorProviderProps<T>) => ReactElement;
  /**
   * The React context holding the provider's store, or `null` outside the
   * provider. `useSelectorContext` reads it; read it with that hook instead.
   */
  storeContext: Context<SelectorStore<T> | null>;
}

/**
 * Creates a context whose consumers select a slice of its value and re-render only when that slice changes, unlike
 * React's `useContext`, which re-renders every consumer on any change. Use it for a large, often-changing value, such
 * as a device's status, that many components each read a little of. Read it with `useSelectorContext`.
 *
 * @returns The context, with its `Provider` component.
 */
export function createSelectorContext<T>(): SelectorContext<T> {
  /** Holds the provider's store. */
  const storeContext = createContext<SelectorStore<T> | null>(null);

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
    return (
      <storeContext.Provider value={store}>{children}</storeContext.Provider>
    );
  }

  return { Provider, storeContext };
}
