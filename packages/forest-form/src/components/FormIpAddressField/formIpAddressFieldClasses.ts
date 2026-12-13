import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formIpAddressFieldName = "ForestFormIpAddressField" as const;

/**
 * HTML/CSS classes to access parts of the `FormIpAddressField` component
 */
export interface FormIpAddressFieldClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormIpAddressField` utility classes.
 */
export type FormIpAddressFieldClassKey = keyof FormIpAddressFieldClasses;

/**
 * Generate a utility class name for a given `FormIpAddressField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormIpAddressFieldUtilityClass(slot: string): string {
  return generateUtilityClass(formIpAddressFieldName, slot);
}

/**
 * Utility class map for the `FormIpAddressField` component.
 */
const formIpAddressFieldClasses: FormIpAddressFieldClasses =
  generateUtilityClasses(formIpAddressFieldName, [
    "root",
  ] satisfies FormIpAddressFieldClassKey[]);

export default formIpAddressFieldClasses;
