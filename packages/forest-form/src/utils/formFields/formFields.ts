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
 * form spans pages. Leaving a field out, or naming one the form doesn't
 * have, is a type error. Name an array's items with `*`, e.g.
 * `users.*.name`. Type a definition kept outside a component with it.
 *
 * @example
 * ```ts
 * const settingsFields: FormFieldDefinitions<Settings> = {
 *   "wifi.ssid": { label: "Network name", route: "/settings/wifi" },
 *   "users.*.name": { label: "User name", route: "/settings/users" },
 *   hostname: { label: "Device name" },
 * };
 * ```
 *
 * @typeParam TFieldValues - The form's values.
 * @typeParam TLeaves - Paths of object values that are one field each.
 */
export type FormFieldDefinitions<
  TFieldValues extends FieldValues = FieldValues,
  TLeaves extends string = never,
> = Record<FormFieldKey<TFieldValues, TLeaves>, FormFieldDefinition>;

/**
 * The key of a field's definition: its name with each array index as `*`.
 *
 * @param name - The field's name, e.g. `users.0.name`.
 * @returns The key, e.g. `users.*.name`.
 */
export function formFieldKey(name: string): string {
  return name.replace(/(^|\.)\d+(?=\.|$)/g, "$1*");
}
