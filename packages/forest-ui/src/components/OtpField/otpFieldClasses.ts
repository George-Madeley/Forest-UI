import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const otpFieldName = "ForestOtpField" as const;

/**
 * HTML/CSS classes to access parts of the `OtpField` component.
 */
export interface OtpFieldClasses {
  /**
   * The root element: the group holding the label, the boxes and the helper
   * text.
   */
  root: string;
  /**
   * Each single-character box, a `TextField`.
   */
  input: string;
}

/**
 * Valid slot/state keys for `OtpField` utility classes.
 */
export type OtpFieldClassKey = keyof OtpFieldClasses;

/**
 * Generate a utility class name for a given `OtpField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getOtpFieldUtilityClass(slot: string): string {
  return generateUtilityClass(otpFieldName, slot);
}

/**
 * Utility class map for the `OtpField` component.
 */
const otpFieldClasses: OtpFieldClasses = generateUtilityClasses(otpFieldName, [
  "root",
  "input",
] satisfies OtpFieldClassKey[]);

export default otpFieldClasses;
