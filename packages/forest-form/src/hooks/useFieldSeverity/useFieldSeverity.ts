"use client";

import { useCallback, useContext, useSyncExternalStore } from "react";

import {
  FieldSeverityEntry,
  formSeverityContext,
} from "../../providers/FormSeverityProvider";

/** Subscribes to nothing, outside a `FormSeverityProvider`. */
const subscribeToNothing = () => () => {};

/**
 * Reads a field's severity from the nearest `FormSeverityProvider`. The
 * component re-renders only when that field's entry changes. Every `Form*`
 * field and `Controller` reads its own.
 *
 * @param name - The field's name.
 * @returns The field's severity and message; `undefined` when it has none,
 * or outside a `FormSeverityProvider`.
 */
export default function useFieldSeverity(
  name: string
): FieldSeverityEntry | undefined {
  /** The store, if inside a provider. */
  const store = useContext(formSeverityContext);
  /** Reads the field's entry. */
  const getSnapshot = useCallback(() => store?.get(name), [store, name]);
  return useSyncExternalStore(
    store?.subscribe ?? subscribeToNothing,
    getSnapshot,
    getSnapshot
  );
}
