import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formPhoneFieldName = "ForestFormPhoneField" as const;

/**
 * HTML/CSS classes to access parts of the `FormPhoneField` component
 */
export interface FormPhoneFieldClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormPhoneField` utility classes.
 */
export type FormPhoneFieldClassKey = keyof FormPhoneFieldClasses;

/**
 * Generate a utility class name for a given `FormPhoneField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormPhoneFieldUtilityClass(slot: string): string {
  return generateUtilityClass(formPhoneFieldName, slot);
}

/**
 * Utility class map for the `FormPhoneField` component.
 */
const formPhoneFieldClasses: FormPhoneFieldClasses = generateUtilityClasses(
  formPhoneFieldName,
  ["root"] satisfies FormPhoneFieldClassKey[]
);

export default formPhoneFieldClasses;
