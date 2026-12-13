import { ReactNode } from "react";
import { BrowserNativeObject, FieldValues, Primitive } from "react-hook-form";

/**
 * How a field is shown to the user, wherever the form names it.
 */
export interface FormFieldDefinition {
  /** The field's label, as its `label` prop reads. */
  label: ReactNode;
  /**
   * The page the field is on.
   * @default the page the form is on
   */
  route?: string;
}

/** A value that is one field, not a group of them. */
type LeafValue = Primitive | BrowserNativeObject;

/**
 * The key of a field, or of the fields under a value.
 *
 * @typeParam TValue - The value.
 * @typeParam TPath - Its path.
 * @typeParam TLeaves - Paths of object values that are one field each.
 */
type FieldKeyOf<TValue, TPath extends string, TLeaves extends string> = [
  TPath,
] extends [TLeaves]
  ? TPath
  : [NonNullable<TValue>] extends [LeafValue]
    ? TPath
    : NonNullable<TValue> extends readonly (infer TItem)[]
      ? [NonNullable<TItem>] extends [LeafValue]
        ? TPath
        : FormFieldKey<NonNullable<TItem>, TLeaves, `${TPath}.*.`>
      : FormFieldKey<NonNullable<TValue>, TLeaves, `${TPath}.`>;

/**
 * The key of every field of a form's values: the dotted path of each value
 * that isn't an object, with `*` for an array's index. An array of
 * primitives is one field, as checkbox groups hold.
 *
 * @typeParam TFieldValues - The form's values.
 * @typeParam TLeaves - Paths of object values that are one field each, e.g.
 * a coordinate.
 * @typeParam TPrefix - The path so far.
 */
export type FormFieldKey<
  TFieldValues,
  TLeaves extends string = never,
  TPrefix extends string = "",
> = {
  [K in keyof TFieldValues & string]-?: FieldKeyOf<
    TFieldValues[K],
    `${TPrefix}${K}`,
    TLeaves
  >;
}[keyof TFieldValues & string];

/**
 * The definition of every field of a form: its label, and its page when the
 * form spans pages.
 *
 * @typeParam TFieldValues - The form's values.
 * @typeParam TLeaves - Paths of object values that are one field each.
 */
export type FormFieldDefinitions<
  TFieldValues extends FieldValues = FieldValues,
  TLeaves extends string = never,
> = Record<FormFieldKey<TFieldValues, TLeaves>, FormFieldDefinition>;

/** Ties a form's field definitions to its values' type. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- a type-only brand
declare const formValues: unique symbol;

/**
 * A form's field definitions, from {@link defineFormFields}, keyed by
 * {@link formFieldKey}.
 *
 * @typeParam TFieldValues - The form's values.
 */
export type FormFields<TFieldValues extends FieldValues = FieldValues> =
  Readonly<Record<string, FormFieldDefinition>> & FormFieldsBrand<TFieldValues>;

/**
 * Marks field definitions as a form's, holding its values' type for type
 * checks only.
 *
 * @typeParam TFieldValues - The form's values.
 */
type FormFieldsBrand<TFieldValues extends FieldValues> = Readonly<
  Partial<Record<typeof formValues, TFieldValues>>
>;

/**
 * Defines every field of a form, checked by TypeScript: leaving one out is
 * an error. Name an array's items with `*`, e.g. `users.*.name`. A field
 * whose value is an object, such as a coordinate, goes in the second type
 * argument, so its own parts aren't asked for.
 *
 * @example
 * ```ts
 * const settingsFields = defineFormFields<Settings>()({
 *   "wifi.ssid": { label: "Network name", route: "/settings/wifi" },
 *   "users.*.name": { label: "User name", route: "/settings/users" },
 *   hostname: { label: "Device name" },
 * });
 * ```
 *
 * @returns A function that takes the definitions and returns them as given.
 */
export function defineFormFields<
  TFieldValues extends FieldValues,
  TLeaves extends string = never,
>() {
  return (
    fields: FormFieldDefinitions<TFieldValues, TLeaves>
  ): FormFieldDefinitions<TFieldValues, TLeaves> &
    FormFieldsBrand<TFieldValues> => fields;
}

/**
 * The key of a field's definition: its name with each array index as `*`.
 *
 * @param name - The field's name, e.g. `users.0.name`.
 * @returns The key, e.g. `users.*.name`.
 */
export function formFieldKey(name: string): string {
  return name.replace(/(^|\.)\d+(?=\.|$)/g, "$1*");
}
