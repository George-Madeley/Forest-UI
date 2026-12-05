"use client";

import { JsonSerializable, WidenBoolean } from "../../types/serializable";
import useStorage, { UseStorageReturn } from "../useStorage";

/**
 * Allows a component to sync state with storage and persist after refresh.
 *
 * If two components access storage with the same key, their states will remain
 * in sync with each other. If one component changes the state, the other will
 * re-render with that new state value.
 *
 * The state type is inferred from `initialState` the way `useState` infers
 * it, so an `initialState` of `0` gives a `number` state, not the literal `0`.
 *
 * @typeParam T - Type of the stored value.
 * @param key - THe unique key to assign to the state
 * @param initialState - Function returning the initial state value, called
 * once
 * @returns The value, setter, and remover to the remove the key from storage
 */
export default function useSessionStorage<T>(
  key: string,
  initialState: () => T & JsonSerializable
): UseStorageReturn<WidenBoolean<T>>;
/**
 * Allows a component to sync state with storage and persist after refresh.
 *
 * If two components access storage with the same key, their states will remain
 * in sync with each other. If one component changes the state, the other will
 * re-render with that new state value.
 *
 * The state type is inferred from `initialState` the way `useState` infers
 * it, so an `initialState` of `0` gives a `number` state, not the literal `0`.
 *
 * @typeParam T - Type of the stored value.
 * @param key - THe unique key to assign to the state
 * @param initialState - The initial state value
 * @returns The value, setter, and remover to the remove the key from storage
 */
export default function useSessionStorage<T>(
  key: string,
  initialState: T & JsonSerializable
): UseStorageReturn<WidenBoolean<T>>;
/**
 * Allows a component to sync state with storage and persist after refresh.
 *
 * If two components access storage with the same key, their states will remain
 * in sync with each other. If one component changes the state, the other will
 * re-render with that new state value.
 *
 * The state type is inferred from `initialState` the way `useState` infers
 * it, so an `initialState` of `0` gives a `number` state, not the literal `0`.
 *
 * @typeParam T - Type of the stored value.
 * @param key - THe unique key to assign to the state
 * @param initialState - The initial state value, or a function returning it
 * @returns The value, setter, and remover to the remove the key from storage
 */
export default function useSessionStorage<T>(
  key: string,
  initialState: (T & JsonSerializable) | (() => T & JsonSerializable)
): UseStorageReturn<WidenBoolean<T>>;
/**
 * Implementation of the overloads above.
 *
 * @param key - See the overloads.
 * @param initialState - See the overloads.
 * @returns See the overloads.
 */
export default function useSessionStorage<T>(
  key: string,
  initialState: (T & JsonSerializable) | (() => T & JsonSerializable)
) {
  return useStorage<T>(
    key,
    initialState,
    typeof window === "undefined" ? undefined : sessionStorage
  );
}
