"use client";

import { Serializable } from "../types/serializable";
import useStorage from "./useStorage";

/**
 * Allows a component to sync state with storage and persist after refresh.
 *
 * If two components access storage with the same key, their states will remain
 * in sync with each other. If one component changes the state, the other will
 * re-render with that new state value.
 *
 * @param key - THe unique key to assign to the state
 * @param initialState - The initial state value
 * @returns The value, setter, and remover to the remove the key from storage
 */
export default function useSessionStorage<T extends Serializable>(
  key: string,
  initialState: T | (() => T)
) {
  return useStorage(
    key,
    initialState,
    typeof window === "undefined" ? undefined : sessionStorage
  );
}
