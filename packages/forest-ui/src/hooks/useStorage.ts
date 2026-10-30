"use client";

import {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useState,
} from "react";

import { Serializable } from "../types/serializable";

/**
 * Allows a component to sync state with storage and persist after refresh.
 *
 * If two components access storage with the same key, their states will remain
 * in sync with each other. If one component changes the state, the other will
 * re-render with that new state value.
 *
 * @param key - THe unique key to assign to the state
 * @param initialState - The initial state value
 * @param storageObject - The storage object to save the data to.
 * @returns The value, setter, and remover to the remove the key from storage
 */
export default function useStorage<T extends Serializable>(
  key: string,
  initialState: T | (() => T),
  storageObject: Storage | undefined
) {
  /**
   * Handles loading the state from storage
   */
  const [value, setValue] = useState<T>(() => {
    if (typeof window !== "undefined" && storageObject !== undefined) {
      /** Raw JSON stored under `key`, or `null` if unset. */
      const jsonValue = storageObject.getItem(key);
      if (jsonValue !== null) {
        /**
         * Parsed stored value; falsy values are ignored in favour of `initialState`.
         */
        const value = JSON.parse(jsonValue);
        if (value) return value;
      }
    }

    if (typeof initialState === "function") {
      return initialState();
    } else {
      return initialState;
    }
  });

  // Update state when storage changes (cross-tab/window)
  useEffect(() => {
    if (typeof window === "undefined" || !storageObject) return;

    /**
     * Syncs state from writes made in other tabs/windows. Falls back to
     * `initialState` when the key is removed or the stored value is not valid JSON.
     */
    const handleStorage = (event: StorageEvent) => {
      try {
        if (event.storageArea === storageObject && event.key === key) {
          if (event.newValue === null) {
            setValue(initialState);
          } else {
            setValue(JSON.parse(event.newValue));
          }
        }
      } catch {
        setValue(initialState);
      }
    };

    window.addEventListener("storage", handleStorage);

    // Custom event for same-window updates
    /**
     * Syncs state from `storage-change` events, which this hook dispatches for
     * same-window writes since the native `storage` event only fires in other
     * windows.
     */
    const handleCustomEvent = (event: Event) => {
      /** Payload of the `storage-change` event: `{ key, value }`. */
      const detail = (event as CustomEvent).detail;
      if (detail.key === key) {
        setValue(detail.value);
      }
    };
    window.addEventListener("storage-change", handleCustomEvent);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("storage-change", handleCustomEvent);
    };
  }, [initialState, key, storageObject]);

  /**
   * Keeps the value in sync with the storage
   */
  useEffect(() => {
    if (typeof window === "undefined" || storageObject === undefined) return;
    if (value === undefined) {
      storageObject.removeItem(key);
    } else {
      storageObject.setItem(key, JSON.stringify(value));
    }
    // Dispatch custom event for same-window sync
    window.dispatchEvent(
      new CustomEvent("storage-change", {
        detail: { key, value },
      })
    );
  }, [key, value, storageObject]);

  /**
   * Remove the value from storage
   */
  const remove = useCallback(() => {
    if (typeof window !== "undefined" && storageObject !== undefined) {
      storageObject.removeItem(key);
    }
    setValue(initialState);
  }, [initialState, key, storageObject]);

  return [value, setValue as Dispatch<SetStateAction<T>>, remove] as const;
}
