import { ReactNode } from "react";
import { Control, FieldValues } from "react-hook-form";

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
 * Where a severity came from: `"manual"` for `setSeverity`, or the severity
 * of the schema that found it.
 */
export type FieldSeveritySource = "manual" | SchemaSeverity;

/**
 * The severities a schema can set. Errors that block submitting belong in
 * react-hook-form's `resolver`.
 */
export type SchemaSeverity = Exclude<FieldSeverity, "error">;

/**
 * What a field tells the form about itself when it renders, for
 * notifications about it.
 */
export interface RegisteredField {
  /** The field's id. */
  id: string;
  /** The field's label. */
  label?: ReactNode;
}

/**
 * Holds the severities of a form's fields by field name, and the labels and
 * ids of the fields that have rendered.
 */
export interface FormSeverityStore {
  /**
   * The field's severity: the most severe of its sources', `"manual"`
   * winning a tie.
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
   * @param source - Where it came from.
   */
  set: (
    name: string,
    entry: FieldSeverityEntry | undefined,
    source?: FieldSeveritySource
  ) => void;
  /**
   * Replaces every entry from a source.
   *
   * @param source - Where they came from.
   * @param entries - The entries by field name.
   */
  replace: (
    source: FieldSeveritySource,
    entries: ReadonlyMap<string, FieldSeverityEntry>
  ) => void;
  /**
   * Clears every field's severity from a source.
   *
   * @param source - Where they came from.
   * @default "manual"
   */
  clear: (source?: FieldSeveritySource) => void;
  /**
   * Calls `listener` after each change of severity.
   *
   * @param listener - Called after each change.
   * @returns Stops the calls.
   */
  subscribe: (listener: () => void) => () => void;
  /**
   * Records a field's id and label. Fields do it as they render, and keep
   * them after they unmount, e.g. on another page.
   *
   * @param name - The field's name.
   * @param field - Its id and label.
   */
  registerField: (name: string, field: RegisteredField) => void;
  /**
   * A field's id and label, if it has rendered.
   *
   * @param name - The field's name.
   * @returns Its id and label.
   */
  getField: (name: string) => RegisteredField | undefined;
}

/** The severities, most severe first. */
const severityRank: readonly FieldSeverity[] = [
  "error",
  "warning",
  "info",
  "success",
];

/**
 * Whether two entries read the same.
 *
 * @param a - An entry.
 * @param b - Another.
 * @returns True when both are missing, or have the same severity and message.
 */
const sameEntry = (
  a: FieldSeverityEntry | undefined,
  b: FieldSeverityEntry | undefined
) =>
  a === b ||
  (a !== undefined &&
    b !== undefined &&
    a.severity === b.severity &&
    a.message === b.message);

/**
 * Makes an empty severity store, for a form of your own. Forms built with
 * `useForm` get theirs from {@link getFormSeverityStore}.
 *
 * @returns The store.
 */
export function createFormSeverityStore(): FormSeverityStore {
  /** Each source's entries. */
  const sources = new Map<
    FieldSeveritySource,
    ReadonlyMap<string, FieldSeverityEntry>
  >();
  /** The winning entry of each field. */
  let merged: ReadonlyMap<string, FieldSeverityEntry> = new Map();
  /** The subscribers. */
  const listeners = new Set<() => void>();
  /** The fields that have rendered. */
  const fields = new Map<string, RegisteredField>();

  /** Picks each field's winning entry and tells the subscribers. */
  const update = () => {
    /** The winning entries. */
    const next = new Map<string, FieldSeverityEntry>();
    sources.forEach((entries, source) =>
      entries.forEach((entry, name) => {
        /** The field's entry so far. */
        const current = next.get(name);
        /** How much more severe the new entry is. */
        const diff = current
          ? severityRank.indexOf(current.severity) -
            severityRank.indexOf(entry.severity)
          : 1;
        if (diff > 0 || (diff === 0 && source === "manual")) {
          next.set(name, entry);
        }
      })
    );
    merged = next;
    listeners.forEach((listener) => listener());
  };

  return {
    /** Reads a field's entry. */
    get: (name) => merged.get(name),
    /** Reads every entry. */
    getAll: () => merged,
    /** Sets or clears a field's entry from a source. */
    set: (name, entry, source = "manual") => {
      /** The source's entries. */
      const entries = sources.get(source);
      if (sameEntry(entries?.get(name), entry)) return;
      /** The source's entries with the change. */
      const next = new Map(entries);
      if (entry) next.set(name, entry);
      else next.delete(name);
      sources.set(source, next);
      update();
    },
    /** Replaces a source's entries. */
    replace: (source, entries) => {
      /** The source's entries before. */
      const current = sources.get(source) ?? new Map();
      if (
        current.size === entries.size &&
        [...entries].every(([name, entry]) =>
          sameEntry(current.get(name), entry)
        )
      ) {
        return;
      }
      sources.set(source, entries);
      update();
    },
    /** Clears a source's entries. */
    clear: (source = "manual") => {
      if (!sources.get(source)?.size) return;
      sources.delete(source);
      update();
    },
    /** Adds a subscriber. */
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    /** Records a field. */
    registerField: (name, field) => fields.set(name, field),
    /** Reads a field. */
    getField: (name) => fields.get(name),
  };
}

/** Each form's store, by its `control`. */
const stores = new WeakMap<object, FormSeverityStore>();

/**
 * The severity store of the form that `control` belongs to, made on first
 * use. Its fields read it, so it needs no provider; use it to set severities
 * outside React.
 *
 * @example
 * ```ts
 * getFormSeverityStore(control).set("wifi.channel", {
 *   severity: "warning",
 *   message: "Channel 13 isn't allowed in the US",
 * });
 * ```
 *
 * @param control - The form's `control`, from `useForm`.
 * @returns The form's store.
 */
export function getFormSeverityStore<
  TFieldValues extends FieldValues,
  TContext,
  TTransformedValues,
>(
  control: Control<TFieldValues, TContext, TTransformedValues>
): FormSeverityStore {
  /** The form's store, if made. */
  let store = stores.get(control);
  if (!store) {
    store = createFormSeverityStore();
    stores.set(control, store);
  }
  return store;
}
