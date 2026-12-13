"use client";

import { createContext, PropsWithChildren, ReactNode, useMemo } from "react";

import { FieldSeverity } from "../../components/FormHelperText";

/**
 * A field's severity, set outside react-hook-form, e.g. a server's warning.
 */
export interface FieldSeverityEntry {
  /** How the message reads; colours the field. */
  severity: FieldSeverity;
  /** The message under the field, in place of its helper text. */
  message?: ReactNode;
}

/**
 * Holds the severities of a form's fields, by field name.
 */
export interface FormSeverityStore {
  /**
   * The field's severity.
   *
   * @param name - The field's name.
   * @returns Its entry, the same object until it changes.
   */
  get: (name: string) => FieldSeverityEntry | undefined;
  /**
   * Every field's severity, a new map after each change.
   *
   * @returns The entries by field name.
   */
  getAll: () => ReadonlyMap<string, FieldSeverityEntry>;
  /**
   * Sets a field's severity, or clears it. Setting the same severity and
   * message again changes nothing.
   *
   * @param name - The field's name.
   * @param entry - The severity and message; `undefined` clears it.
   */
  set: (name: string, entry: FieldSeverityEntry | undefined) => void;
  /**
   * Clears every field's severity.
   */
  clear: () => void;
  /**
   * Calls `listener` after each change.
   *
   * @param listener - Called after each change.
   * @returns Stops the calls.
   */
  subscribe: (listener: () => void) => () => void;
}

/**
 * Makes an empty severity store.
 *
 * @returns The store.
 */
export function createFormSeverityStore(): FormSeverityStore {
  /** The entries by field name. */
  let entries: ReadonlyMap<string, FieldSeverityEntry> = new Map();
  /** The subscribers. */
  const listeners = new Set<() => void>();
  /**
   * Replaces the entries and tells the subscribers.
   *
   * @param next - The new entries.
   */
  const update = (next: ReadonlyMap<string, FieldSeverityEntry>) => {
    entries = next;
    listeners.forEach((listener) => listener());
  };
  return {
    /** Reads a field's entry. */
    get: (name) => entries.get(name),
    /** Reads every entry. */
    getAll: () => entries,
    /** Sets or clears a field's entry. */
    set: (name, entry) => {
      /** The field's entry before the change. */
      const current = entries.get(name);
      if (
        current === entry ||
        (current &&
          entry &&
          current.severity === entry.severity &&
          current.message === entry.message)
      ) {
        return;
      }
      /** The entries with the change. */
      const next = new Map(entries);
      if (entry) next.set(name, entry);
      else next.delete(name);
      update(next);
    },
    /** Clears every entry. */
    clear: () => {
      if (entries.size > 0) update(new Map());
    },
    /** Adds a subscriber. */
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

/**
 * The severity store of the nearest `FormSeverityProvider`.
 */
export const formSeverityContext = createContext<FormSeverityStore | null>(
  null
);

/**
 * FormSeverityProvider props.
 */
export interface FormSeverityProviderProps {
  /**
   * A store of your own, e.g. to set severities from outside React. Made by
   * {@link createFormSeverityStore}; by default the provider makes one.
   */
  store?: FormSeverityStore;
}

/**
 * Holds severities for a form's fields beyond react-hook-form's errors:
 * warnings, notes and confirmations, or errors that don't block submitting,
 * e.g. from a server. The fields inside read their own with
 * `useFieldSeverity`; set them with `useFormSeverity`.
 *
 * @example
 * ```tsx
 * <FormSeverityProvider>
 *   <FormProvider {...methods}>
 *     <SettingsForm />
 *   </FormProvider>
 * </FormSeverityProvider>
 * ```
 */
export default function FormSeverityProvider({
  children,
  store: storeProp,
}: PropsWithChildren<FormSeverityProviderProps>) {
  /** The provider's own store, when none is given. */
  const ownStore = useMemo(() => createFormSeverityStore(), []);

  return (
    <formSeverityContext.Provider value={storeProp ?? ownStore}>
      {children}
    </formSeverityContext.Provider>
  );
}
