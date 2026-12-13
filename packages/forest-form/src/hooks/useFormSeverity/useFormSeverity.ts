"use client";

import type { ExplicitOmit } from "@forest/ui/types/utility";
import { ReactNode, useContext, useMemo, useSyncExternalStore } from "react";

import { FieldSeverity } from "../../components/FormHelperText";
import {
  FieldSeverityEntry,
  formSeverityContext,
} from "../../providers/FormSeverityProvider";

/**
 * What {@link useFormSeverity} returns.
 */
export interface UseFormSeverityReturn {
  /** Every field's severity, by field name. */
  severities: ReadonlyMap<string, FieldSeverityEntry>;
  /**
   * Sets a field's severity and the message under it.
   *
   * @param name - The field's name.
   * @param severity - How the message reads.
   * @param message - The message, in place of the field's helper text.
   */
  setSeverity: (
    name: string,
    severity: FieldSeverity,
    message?: ReactNode
  ) => void;
  /**
   * Clears a field's severity, or every field's.
   *
   * @param name - The field's name; every field's when left out.
   */
  clearSeverity: (name?: string) => void;
}

/**
 * Sets and reads the severities of the nearest `FormSeverityProvider`'s
 * fields. `setSeverity` and `clearSeverity` keep their identity, so effects
 * can depend on them. A react-hook-form error still takes precedence over a field's
 * severity, and a severity doesn't stop `handleSubmit`; use `setError` for
 * an error that should.
 *
 * @example
 * ```tsx
 * const { setSeverity } = useFormSeverity();
 * setSeverity("wifi.channel", "warning", "Channel 13 isn't allowed in the US");
 * ```
 *
 * @returns The severities, and functions to set and clear them.
 * @throws Outside a `FormSeverityProvider`.
 */
export default function useFormSeverity(): UseFormSeverityReturn {
  /** The store. */
  const store = useContext(formSeverityContext);
  if (!store) {
    throw new Error("useFormSeverity must be used in a FormSeverityProvider");
  }
  /** Every field's entry. */
  const severities = useSyncExternalStore(
    store.subscribe,
    store.getAll,
    store.getAll
  );

  /** The setters, the same functions while the store is. */
  const setters = useMemo<ExplicitOmit<UseFormSeverityReturn, "severities">>(
    () => ({
      /** Sets a field's severity. */
      setSeverity: (name, severity, message) =>
        store.set(name, { severity, message }),
      /** Clears a field's severity, or every field's. */
      clearSeverity: (name) =>
        name === undefined ? store.clear() : store.set(name, undefined),
    }),
    [store]
  );

  return useMemo(() => ({ severities, ...setters }), [severities, setters]);
}
