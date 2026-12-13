import { ReactNode } from "react";
import { Control, FieldValues } from "react-hook-form";

import { FieldSeverity } from "../../components/FormHelperText";
import { FormFieldDefinition, formFieldKey } from "../formFields";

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
  /** The page the field rendered on. */
  pathname?: string;
  /**
   * Throws, rather than logs, when the field differs from its definition.
   * @default false
   */
  strict?: boolean;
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
   * Sets `setSeverity`'s entries for fields that have none yet, once per
   * field: a field seeded before is skipped, even after it's cleared. Safe
   * while rendering: subscribers hear of it once the render is done.
   *
   * @param entries - The entries by field name.
   */
  seed: (entries: Iterable<[string, FieldSeverityEntry]>) => void;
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
  /**
   * Sets the form's field definitions, from `useFormErrorNotifier`'s
   * `fields`. Each field
   * that renders is checked against its own: a missing definition, another
   * label or another page is logged, or thrown with `strictFields`.
   *
   * @param definitions - The definitions, by key; `undefined` stops the
   * checks.
   */
  setDefinitions: (
    definitions: Readonly<Record<string, FormFieldDefinition>> | undefined
  ) => void;
  /**
   * A field's definition.
   *
   * @param name - The field's name; array indexes match `*`.
   * @returns Its definition, if any.
   */
  getDefinition: (name: string) => FormFieldDefinition | undefined;
}

/**
 * Whether a label can be compared with another.
 *
 * @param label - The label.
 * @returns True for text and numbers.
 */
const isComparable = (label: ReactNode): label is string | number =>
  typeof label === "string" || typeof label === "number";

/**
 * How a field differs from its definition.
 *
 * @param name - The field's name.
 * @param field - The field as it rendered.
 * @param definition - Its definition, if any.
 * @returns The difference, if any.
 */
const fieldProblem = (
  name: string,
  field: RegisteredField,
  definition: FormFieldDefinition | undefined
) => {
  if (!definition) return `"${name}" isn't in the form's field definitions`;
  if (
    isComparable(field.label) &&
    isComparable(definition.label) &&
    field.label !== definition.label
  ) {
    return `"${name}" is labelled "${field.label}", but its definition says "${definition.label}"`;
  }
  if (
    definition.route !== undefined &&
    field.pathname !== undefined &&
    field.pathname !== definition.route
  ) {
    return `"${name}" renders on ${field.pathname}, but its definition's route is ${definition.route}`;
  }
  return undefined;
};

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
  /** The form's field definitions, by key. */
  let definitions: Readonly<Record<string, FormFieldDefinition>> | undefined;
  /** The fields seeded with a default severity. */
  const seeded = new Set<string>();
  /** The problems already logged. */
  const logged = new Set<string>();

  /**
   * Reports how a field differs from its definition: throws when the field
   * is strict, else logs it once.
   *
   * @param name - The field's name.
   * @param field - The field as it rendered.
   * @throws When the field is strict and differs.
   */
  const check = (name: string, field: RegisteredField) => {
    if (!definitions) return;
    /** The difference, if any. */
    const problem = fieldProblem(name, field, definitions[formFieldKey(name)]);
    if (!problem) return;
    if (field.strict) throw new Error(`@forest/form: ${problem}`);
    if (logged.has(problem)) return;
    logged.add(problem);
    console.warn(`@forest/form: ${problem}`);
  };

  /**
   * Picks each field's winning entry and tells the subscribers.
   *
   * @param defer - Tells them after the current task, e.g. a render.
   */
  const update = (defer = false) => {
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
    if (defer) {
      queueMicrotask(() => listeners.forEach((listener) => listener()));
    } else {
      listeners.forEach((listener) => listener());
    }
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
    /** Fills in manual entries for fields without one. */
    seed: (entries) => {
      /** The manual entries. */
      const manual = new Map(sources.get("manual"));
      /** How many there were. */
      const before = manual.size;
      for (const [name, entry] of entries) {
        if (seeded.has(name) || manual.has(name)) continue;
        seeded.add(name);
        manual.set(name, entry);
      }
      if (manual.size === before) return;
      sources.set("manual", manual);
      update(true);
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
    /** Records a field and checks it. */
    registerField: (name, field) => {
      fields.set(name, field);
      check(name, field);
    },
    /** Reads a field. */
    getField: (name) => fields.get(name),
    /** Sets the definitions and checks the fields that rendered. */
    setDefinitions: (next) => {
      definitions = next;
      fields.forEach((field, name) => check(name, field));
    },
    /** Reads a field's definition. */
    getDefinition: (name) => definitions?.[formFieldKey(name)],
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
