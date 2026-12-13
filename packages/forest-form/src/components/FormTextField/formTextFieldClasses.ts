import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formTextFieldName = "ForestFormTextField" as const;

/**
 * HTML/CSS classes to access parts of the `FormTextField` component
 */
export interface FormTextFieldClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormTextField` utility classes.
 */
export type FormTextFieldClassKey = keyof FormTextFieldClasses;

/**
 * Generate a utility class name for a given `FormTextField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormTextFieldUtilityClass(slot: string): string {
  return generateUtilityClass(formTextFieldName, slot);
}

/**
 * Utility class map for the `FormTextField` component.
 */
const formTextFieldClasses: FormTextFieldClasses = generateUtilityClasses(
  formTextFieldName,
  ["root"] satisfies FormTextFieldClassKey[]
);

export default formTextFieldClasses;
