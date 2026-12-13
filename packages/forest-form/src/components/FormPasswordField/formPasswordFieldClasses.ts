import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formPasswordFieldName = "ForestFormPasswordField" as const;

/**
 * HTML/CSS classes to access parts of the `FormPasswordField` component
 */
export interface FormPasswordFieldClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormPasswordField` utility classes.
 */
export type FormPasswordFieldClassKey = keyof FormPasswordFieldClasses;

/**
 * Generate a utility class name for a given `FormPasswordField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormPasswordFieldUtilityClass(slot: string): string {
  return generateUtilityClass(formPasswordFieldName, slot);
}

/**
 * Utility class map for the `FormPasswordField` component.
 */
const formPasswordFieldClasses: FormPasswordFieldClasses =
  generateUtilityClasses(formPasswordFieldName, [
    "root",
  ] satisfies FormPasswordFieldClassKey[]);

export default formPasswordFieldClasses;
