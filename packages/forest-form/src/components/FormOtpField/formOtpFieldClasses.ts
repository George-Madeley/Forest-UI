import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formOtpFieldName = "ForestFormOtpField" as const;

/**
 * HTML/CSS classes to access parts of the `FormOtpField` component
 */
export interface FormOtpFieldClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormOtpField` utility classes.
 */
export type FormOtpFieldClassKey = keyof FormOtpFieldClasses;

/**
 * Generate a utility class name for a given `FormOtpField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormOtpFieldUtilityClass(slot: string): string {
  return generateUtilityClass(formOtpFieldName, slot);
}

/**
 * Utility class map for the `FormOtpField` component.
 */
const formOtpFieldClasses: FormOtpFieldClasses = generateUtilityClasses(
  formOtpFieldName,
  ["root"] satisfies FormOtpFieldClassKey[]
);

export default formOtpFieldClasses;
