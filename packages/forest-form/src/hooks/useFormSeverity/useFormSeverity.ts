"use client";

import type { ExplicitOmit } from "@forest/ui/types/utility";
import { ReactNode, useEffect, useMemo, useSyncExternalStore } from "react";
import {
  DeepPartial,
  FieldPath,
  FieldValues,
  useFormContext,
  UseFormStateProps,
  useWatch,
} from "react-hook-form";

import { FieldSeverity } from "../../components/FormHelperText";
import {
  FieldSeverityEntry,
  getFormSeverityStore,
  SchemaSeverity,
} from "../../utils/formSeverityStore";
import {
  StandardSchema,
  validateStandardSchema,
} from "../../utils/standardSchema";

/**
 * useFormSeverity options.
 */
export interface UseFormSeverityOptions<
  TFieldValues extends FieldValues = FieldValues,
  TTransformedValues = TFieldValues,
> {
  /**
   * The form's `control`, as its fields take it. Needed outside the form's
   * `FormProvider`, e.g. in the component that calls `useForm`.
   * @default the `FormProvider`'s
   */
  control?: UseFormStateProps<TFieldValues, TTransformedValues>["control"];
  /**
   * A Standard Schema (Zod, Valibot, ArkType…) per severity, checked
   * against the form's values on every change; each issue sets its field's
   * severity, with its message. Errors that block submitting belong in
   * react-hook-form's `resolver`. Define them outside the component, so
   * they aren't checked again on every render.
   */
  schemas?: FormSeveritySchemas<NoInfer<TFieldValues>>;
}

/**
 * A Standard Schema per severity, checked against a form's values.
 */
export type FormSeveritySchemas<
  TFieldValues extends FieldValues = FieldValues,
> = Partial<Record<SchemaSeverity, StandardSchema<DeepPartial<TFieldValues>>>>;

/**
 * A name `setSeverity` takes: a field's, or `root` and `root.*` for the
 * form's own, as react-hook-form names its errors.
 */
export type FormSeverityName<TFieldValues extends FieldValues = FieldValues> =
  | FieldPath<TFieldValues>
  | "root"
  | `root.${string}`;

/**
 * What {@link useFormSeverity} returns.
 */
export interface UseFormSeverityReturn<
  TFieldValues extends FieldValues = FieldValues,
> {
  /** Every field's severity, by field name. The form's own are `root`. */
  severities: ReadonlyMap<string, FieldSeverityEntry>;
  /**
   * Sets a field's severity and the message under it. It outranks a
   * schema's of the same severity.
   *
   * @param name - The field's name.
   * @param severity - How the message reads.
   * @param message - The message, in place of the field's helper text.
   */
  setSeverity: (
    name: FormSeverityName<TFieldValues>,
    severity: FieldSeverity,
    message?: ReactNode
  ) => void;
  /**
   * Clears a field's severity, or every field's, as set by `setSeverity`.
   *
   * @param name - The field's name; every field's when left out.
   */
  clearSeverity: (name?: FormSeverityName<TFieldValues>) => void;
}

/** Checks nothing. */
const noSchemas: FormSeveritySchemas = {};

/** The severities a schema can set. */
const schemaSeverities: readonly SchemaSeverity[] = [
  "warning",
  "info",
  "success",
];

/**
 * Sets and reads the severities of a form's fields beyond react-hook-form's
 * errors: warnings, notes and confirmations, or errors that don't block
 * submitting, e.g. from a server. They live with the form's `control`, so
 * its fields read them with no provider. `setSeverity` and `clearSeverity`
 * keep their identity, so effects can depend on them. A react-hook-form
 * error still takes precedence; use `setError` for an error that should
 * block submitting.
 *
 * @example
 * ```tsx
 * const { control } = useForm<Settings>();
 * const { setSeverity } = useFormSeverity({
 *   control,
 *   schemas: { warning: settingsWarnings },
 * });
 * setSeverity("wifi.ssid", "info", "Shown to nearby devices");
 * ```
 *
 * @param options - The form, and schemas to check its values against.
 * @returns The severities, and functions to set and clear them.
 * @throws Without the form's `control` or its `FormProvider`.
 */
export default function useFormSeverity<
  TFieldValues extends FieldValues = FieldValues,
  TTransformedValues = TFieldValues,
>(
  options: UseFormSeverityOptions<TFieldValues, TTransformedValues> = {}
): UseFormSeverityReturn<TFieldValues> {
  /** The form, when inside its `FormProvider`. */
  const form: {
    control: UseFormStateProps<TFieldValues, TTransformedValues>["control"];
  } | null = useFormContext<TFieldValues, unknown, TTransformedValues>();
  /** The form's control. */
  const control = options.control ?? form?.control;
  if (!control) {
    throw new Error(
      "useFormSeverity needs the form's control, or its FormProvider"
    );
  }
  /** The schemas to check. */
  const schemas = options.schemas ?? noSchemas;
  /** The form's store. */
  const store = getFormSeverityStore(control);
  /** Every field's entry. */
  const severities = useSyncExternalStore(
    store.subscribe,
    store.getAll,
    store.getAll
  );
  /** The form's values, watched only to check the schemas. */
  const values = useWatch({ control, disabled: schemas === noSchemas });

  useEffect(() => {
    /** Whether a later check has replaced this one. */
    let stale = false;
    schemaSeverities.forEach((severity) => {
      /** The severity's schema. */
      const schema = schemas[severity];
      if (!schema) return;
      void validateStandardSchema(schema, values).then((messages) => {
        if (stale) return;
        store.replace(
          severity,
          new Map(
            [...messages].map(([name, message]) => [
              name,
              { severity, message },
            ])
          )
        );
      });
    });
    return () => {
      stale = true;
    };
  }, [schemas, store, values]);

  useEffect(
    () => () =>
      schemaSeverities.forEach((severity) => {
        if (schemas[severity]) store.clear(severity);
      }),
    [schemas, store]
  );

  /** The setters, the same functions while the store is. */
  const setters = useMemo<
    ExplicitOmit<UseFormSeverityReturn<TFieldValues>, "severities">
  >(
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
