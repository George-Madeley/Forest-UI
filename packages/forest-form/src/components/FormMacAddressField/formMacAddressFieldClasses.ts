import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formMacAddressFieldName = "ForestFormMacAddressField" as const;

/**
 * HTML/CSS classes to access parts of the `FormMacAddressField` component
 */
export interface FormMacAddressFieldClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormMacAddressField` utility classes.
 */
export type FormMacAddressFieldClassKey = keyof FormMacAddressFieldClasses;

/**
 * Generate a utility class name for a given `FormMacAddressField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormMacAddressFieldUtilityClass(slot: string): string {
  return generateUtilityClass(formMacAddressFieldName, slot);
}

/**
 * Utility class map for the `FormMacAddressField` component.
 */
const formMacAddressFieldClasses: FormMacAddressFieldClasses =
  generateUtilityClasses(formMacAddressFieldName, [
    "root",
  ] satisfies FormMacAddressFieldClassKey[]);

export default formMacAddressFieldClasses;
