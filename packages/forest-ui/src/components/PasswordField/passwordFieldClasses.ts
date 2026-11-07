import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const passwordFieldName = "ForestPasswordField" as const;

/**
 * HTML/CSS classes to access parts of the `PasswordField` component.
 */
export interface PasswordFieldClasses {
  /**
   * The root container of the `PasswordField` component, wrapping the
   * input, strength segments, and helper text.
   */
  root: string;
  /**
   * The themed `TextField` input element.
   */
  input: string;
  /**
   * The container that wraps the password strength segments.
   */
  strength: string;
  /**
   * An individual password strength segment bar.
   */
  segment: string;
  /**
   * The helper text element rendered underneath the strength segments.
   */
  helperText: string;
  /**
   * Applied to the helper text when the field is in an error state.
   */
  colorError: string;
  /**
   * Applied to a strength segment when the score is `1` (weakest).
   */
  colorError_: string;
  /**
   * Applied to a strength segment when the score is `2`.
   */
  colorWarning: string;
  /**
   * Applied to a strength segment when the score is `3`.
   */
  colorSuccess: string;
  /**
   * Applied to a strength segment when the score is `4` (strongest).
   */
  colorSuccess_: string;
  /**
   * Applied to the root of the `PasswordField` component if the `disabled`
   * prop is set.
   */
  disabled: string;
}

/**
 * Valid slot/state keys for `PasswordField` utility classes.
 */
export type PasswordFieldClassKey = keyof PasswordFieldClasses;

/**
 * Generate a utility class name for a given `PasswordField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getPasswordFieldUtilityClass(slot: string): string {
  return generateUtilityClass(passwordFieldName, slot);
}

/**
 * Utility class map for the `PasswordField` component.
 */
const passwordFieldClasses: PasswordFieldClasses = generateUtilityClasses(
  passwordFieldName,
  [
    "root",
    "input",
    "strength",
    "segment",
    "helperText",
    "colorError",
    "colorError_",
    "colorWarning",
    "colorSuccess",
    "colorSuccess_",
    "disabled",
  ] satisfies PasswordFieldClassKey[]
);

export default passwordFieldClasses;
