"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Control, FieldValues, useFormContext } from "react-hook-form";

import {
  FieldSeverityEntry,
  getFormSeverityStore,
} from "../../utils/formSeverityStore";

/** Subscribes to nothing, without a form. */
const subscribeToNothing = () => () => {};

/**
 * Reads a field's severity from its form's severity store. The component
 * re-renders only when that field's entry changes. Every `Form*` field and
 * `FormController` reads its own.
 *
 * @param name - The field's name.
 * @param control - The form's `control`; the `FormProvider`'s by default.
 * @returns The field's severity and message; `undefined` when it has none,
 * or without a form.
 */
export default function useFieldSeverity<
  TFieldValues extends FieldValues = FieldValues,
  TContext = unknown,
  TTransformedValues = TFieldValues,
>(
  name: string,
  control?: Control<TFieldValues, TContext, TTransformedValues>
): FieldSeverityEntry | undefined {
  /** The form, when inside its `FormProvider`. */
  const form: {
    control: Control<TFieldValues, TContext, TTransformedValues>;
  } | null = useFormContext<TFieldValues, TContext, TTransformedValues>();
  /** The form's control. */
  const formControl = control ?? form?.control;
  /** The form's store. */
  const store = formControl ? getFormSeverityStore(formControl) : undefined;
  /** Reads the field's entry. */
  const getSnapshot = useCallback(() => store?.get(name), [store, name]);
  return useSyncExternalStore(
    store?.subscribe ?? subscribeToNothing,
    getSnapshot,
    getSnapshot
  );
}
