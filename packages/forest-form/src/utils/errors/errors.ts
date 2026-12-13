import { FieldError, FieldErrors, FieldValues } from "react-hook-form";

/**
 * One of a form's errors, by the name of its field.
 */
export interface FormFieldError {
  /**
   * The field's name, e.g. `wifi.ssid` or `rules.0.port`. A field array's
   * own error (react-hook-form's `root`) takes the array's name; the form's
   * own errors, from `setError("root.server")`, start with `root`.
   */
  name: string;
  /** The rule that failed, e.g. `required`, or `setError`'s type. */
  type: string;
  /** The error's message. */
  message?: string;
}

/**
 * Whether a value in react-hook-form's errors is an error, not an object of
 * nested fields' errors.
 *
 * @param value - The value.
 * @returns True for a `FieldError`.
 */
const isFieldError = (value: unknown): value is FieldError =>
  typeof value === "object" &&
  value !== null &&
  "type" in value &&
  typeof value.type === "string";

/**
 * Lists react-hook-form's errors, which nest like the form's values, by the
 * dotted names of their fields, in the order react-hook-form holds them.
 *
 * @example
 * ```ts
 * flattenFormErrors(formState.errors);
 * // [{ name: "wifi.ssid", type: "required", message: "Enter the SSID" }]
 * ```
 *
 * @param errors - The errors, e.g. `formState.errors` or what
 * `handleSubmit` passes to its `onInvalid`.
 * @returns One entry per error.
 */
export function flattenFormErrors<TFieldValues extends FieldValues>(
  errors: FieldErrors<TFieldValues>
): FormFieldError[] {
  /** The entries found so far. */
  const found: FormFieldError[] = [];
  /**
   * Adds the errors under a name.
   *
   * @param value - The error, or the object or array of nested errors.
   * @param name - The name it sits under.
   */
  const visit = (value: unknown, name: string) => {
    if (isFieldError(value)) {
      found.push({
        name,
        type: value.type,
        message: typeof value.message === "string" ? value.message : undefined,
      });
      return;
    }
    if (typeof value !== "object" || value === null) return;
    for (const [key, nested] of Object.entries(value)) {
      visit(
        nested,
        name === "" ? key : key === "root" ? name : `${name}.${key}`
      );
    }
  };
  visit(errors, "");
  return found;
}
