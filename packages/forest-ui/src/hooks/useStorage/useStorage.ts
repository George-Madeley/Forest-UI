"use client";

import {
  Dispatch,
  SetStateAction,
  useCallback,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { JsonSerializable, WidenBoolean } from "../../types/serializable";

/** Event dispatched after a same-window write, as `storage` only fires in other windows. */
const STORAGE_CHANGE_EVENT = "storage-change";

/** Detail of a `storage-change` event. */
interface StorageChangeDetail {
  /** The written key. */
  key: string;
  /** The storage area written to; `undefined` for the memory-only store. */
  storageArea: Storage | undefined;
}

/** Values kept in memory per storage area when it throws. */
const memoryStorages = new WeakMap<Storage, Map<string, string>>();
/** Values kept in memory when there is no storage object. */
const detachedMemoryStorage = new Map<string, string>();

/**
 * Gets the in-memory fallback of a storage area, so blocked local and
 * session storage don't share values.
 *
 * @param storageObject - The storage area, if any.
 * @returns The fallback map for that area.
 */
function getMemoryStorage(storageObject: Storage | undefined) {
  if (!storageObject) return detachedMemoryStorage;
  /** The area's existing fallback map. */
  let memory = memoryStorages.get(storageObject);
  if (!memory) {
    memory = new Map();
    memoryStorages.set(storageObject, memory);
  }
  return memory;
}

/**
 * Reads a raw value, falling back to memory when storage is unavailable.
 *
 * @param storageObject - The storage to read from.
 * @param key - The key to read.
 * @returns The stored string, or `null` if unset.
 */
function readRaw(storageObject: Storage | undefined, key: string) {
  try {
    if (storageObject) return storageObject.getItem(key);
  } catch {
    // Storage can throw when blocked by browser privacy settings.
  }
  return getMemoryStorage(storageObject).get(key) ?? null;
}

/**
 * Writes or removes a raw value, falling back to memory when storage is
 * unavailable.
 *
 * @param storageObject - The storage to write to.
 * @param key - The key to write.
 * @param raw - The string to store, or `null` to remove the key.
 */
function writeRaw(
  storageObject: Storage | undefined,
  key: string,
  raw: string | null
) {
  try {
    if (storageObject) {
      if (raw === null) storageObject.removeItem(key);
      else storageObject.setItem(key, raw);
      return;
    }
  } catch {
    // Storage can throw when blocked or full; keep the value in memory instead.
  }
  /** The area's in-memory fallback. */
  const memory = getMemoryStorage(storageObject);
  if (raw === null) memory.delete(key);
  else memory.set(key, raw);
}

/**
 * Value returned by {@link useStorage}, {@link useLocalStorage} and
 * {@link useSessionStorage}.
 *
 * @typeParam T - Type of the stored value.
 */
export type UseStorageReturn<T> = readonly [
  value: T,
  setValue: Dispatch<SetStateAction<T>>,
  remove: () => void,
];

/**
 * Allows a component to sync state with storage and persist after refresh.
 *
 * If two components access storage with the same key, their states will remain
 * in sync with each other, including across tabs. If one component changes the
 * state, the other will re-render with that new state value.
 *
 * During server rendering and hydration the value is `initialState`; the
 * stored value follows immediately after, so server and client markup match.
 * `initialState` is not written to storage until the value is set. Stored
 * values that are not valid JSON read as `initialState`.
 *
 * The state type is inferred from `initialState` the way `useState` infers
 * it, so an `initialState` of `0` gives a `number` state, not the literal `0`.
 *
 * @typeParam T - Type of the stored value.
 * @param key - The unique key to assign to the state
 * @param initialState - Function returning the value used when nothing is
 * stored, called once
 * @param storageObject - The storage object to save the data to.
 * @returns The value, setter, and remover to remove the key from storage
 */
export default function useStorage<T>(
  key: string,
  initialState: () => T & JsonSerializable,
  storageObject: Storage | undefined
): UseStorageReturn<WidenBoolean<T>>;
/**
 * Allows a component to sync state with storage and persist after refresh.
 *
 * If two components access storage with the same key, their states will remain
 * in sync with each other, including across tabs. If one component changes the
 * state, the other will re-render with that new state value.
 *
 * During server rendering and hydration the value is `initialState`; the
 * stored value follows immediately after, so server and client markup match.
 * `initialState` is not written to storage until the value is set. Stored
 * values that are not valid JSON read as `initialState`.
 *
 * The state type is inferred from `initialState` the way `useState` infers
 * it, so an `initialState` of `0` gives a `number` state, not the literal `0`.
 *
 * @typeParam T - Type of the stored value.
 * @param key - The unique key to assign to the state
 * @param initialState - The value used when nothing is stored
 * @param storageObject - The storage object to save the data to.
 * @returns The value, setter, and remover to remove the key from storage
 */
export default function useStorage<T>(
  key: string,
  initialState: T & JsonSerializable,
  storageObject: Storage | undefined
): UseStorageReturn<WidenBoolean<T>>;
/**
 * Allows a component to sync state with storage and persist after refresh.
 *
 * If two components access storage with the same key, their states will remain
 * in sync with each other, including across tabs. If one component changes the
 * state, the other will re-render with that new state value.
 *
 * During server rendering and hydration the value is `initialState`; the
 * stored value follows immediately after, so server and client markup match.
 * `initialState` is not written to storage until the value is set. Stored
 * values that are not valid JSON read as `initialState`.
 *
 * The state type is inferred from `initialState` the way `useState` infers
 * it, so an `initialState` of `0` gives a `number` state, not the literal `0`.
 *
 * @typeParam T - Type of the stored value.
 * @param key - The unique key to assign to the state
 * @param initialState - The value used when nothing is stored, or a function
 * returning it
 * @param storageObject - The storage object to save the data to.
 * @returns The value, setter, and remover to remove the key from storage
 */
export default function useStorage<T>(
  key: string,
  initialState: (T & JsonSerializable) | (() => T & JsonSerializable),
  storageObject: Storage | undefined
): UseStorageReturn<WidenBoolean<T>>;
/**
 * Implementation of the overloads above.
 *
 * @param key - See the overloads.
 * @param initialState - See the overloads.
 * @param storageObject - See the overloads.
 * @returns See the overloads.
 */
export default function useStorage<T extends JsonSerializable>(
  key: string,
  initialState: T | (() => T),
  storageObject: Storage | undefined
): UseStorageReturn<T> {
  /** `initialState`, resolved once so snapshots stay referentially stable. */
  // eslint-disable-next-line react/hook-use-state -- only the lazily resolved initial value is needed
  const [initialValue] = useState(initialState);
  /** Last parsed value, reused while the stored string is unchanged. */
  const cache = useRef<{ key: string; raw: string | null; value: T }>(null);

  /**
   * Reads the current value from storage.
   *
   * @returns The stored value, or `initialValue` if unset or not valid JSON.
   */
  const read = useCallback((): T => {
    /** The stored string. */
    const raw = readRaw(storageObject, key);
    if (cache.current?.key === key && cache.current.raw === raw)
      return cache.current.value;
    /** The parsed value. */
    let value = initialValue;
    if (raw !== null) {
      try {
        value = JSON.parse(raw);
      } catch {
        value = initialValue;
      }
    }
    cache.current = { key, raw, value };
    return value;
  }, [initialValue, key, storageObject]);

  /**
   * Listens for writes to `key` in this window and others.
   *
   * @param onChange - Called when the stored value may have changed.
   * @returns A function that stops listening.
   */
  const subscribe = useCallback(
    (onChange: () => void) => {
      /**
       * Handles writes from other windows.
       *
       * @param event - The storage event.
       */
      const onStorage = (event: StorageEvent) => {
        if (
          event.storageArea === storageObject &&
          (event.key === key || event.key === null)
        )
          onChange();
      };
      /**
       * Handles writes from this window.
       *
       * @param event - The `storage-change` event, whose detail holds the key
       * and storage area.
       */
      const onChangeEvent = (event: Event) => {
        /** The written key and storage area. */
        const detail = (event as CustomEvent<StorageChangeDetail>).detail;
        if (detail?.key === key && detail.storageArea === storageObject)
          onChange();
      };
      window.addEventListener("storage", onStorage);
      window.addEventListener(STORAGE_CHANGE_EVENT, onChangeEvent);
      return () => {
        window.removeEventListener("storage", onStorage);
        window.removeEventListener(STORAGE_CHANGE_EVENT, onChangeEvent);
      };
    },
    [key, storageObject]
  );

  /** The current value. */
  const value = useSyncExternalStore(subscribe, read, () => initialValue);

  /**
   * Writes a value, or removes the key for `undefined`, and notifies every
   * hook using the same key.
   *
   * @param next - The value to store.
   */
  const write = useCallback(
    (next: T | undefined) => {
      writeRaw(
        storageObject,
        key,
        next === undefined ? null : JSON.stringify(next)
      );
      window.dispatchEvent(
        new CustomEvent<StorageChangeDetail>(STORAGE_CHANGE_EVENT, {
          detail: { key, storageArea: storageObject },
        })
      );
    },
    [key, storageObject]
  );

  /** Sets the value, like a `useState` setter. */
  const setValue = useCallback<Dispatch<SetStateAction<T>>>(
    (action) =>
      write(
        typeof action === "function"
          ? (action as (previous: T) => T)(read())
          : action
      ),
    [read, write]
  );

  /** Removes the key from storage; the value returns to `initialState`. */
  const remove = useCallback(() => write(undefined), [write]);

  return [value, setValue, remove] as const;
}
