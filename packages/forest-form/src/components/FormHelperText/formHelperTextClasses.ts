import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

import type { FieldSeverity } from "./FormHelperText";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formHelperTextName = "ForestFormHelperText" as const;

/**
 * HTML/CSS classes to access parts of the `FormHelperText` component
 */
export interface FormHelperTextClasses {
  /**
   * The root element
   */
  root: string;
  /**
   * The root with an `error` severity
   */
  severityError: string;
  /**
   * The root with a `warning` severity
   */
  severityWarning: string;
  /**
   * The root with an `info` severity
   */
  severityInfo: string;
  /**
   * The root with a `success` severity
   */
  severitySuccess: string;
  /**
   * The root when indented to line up with an outlined or filled field's text
   */
  contained: string;
}

/**
 * Valid slot/state keys for `FormHelperText` utility classes.
 */
export type FormHelperTextClassKey = keyof FormHelperTextClasses;

/**
 * Generate a utility class name for a given `FormHelperText` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormHelperTextUtilityClass(slot: string): string {
  return generateUtilityClass(formHelperTextName, slot);
}

/**
 * Utility class map for the `FormHelperText` component.
 */
const formHelperTextClasses: FormHelperTextClasses = generateUtilityClasses(
  formHelperTextName,
  [
    "root",
    "severityError",
    "severityWarning",
    "severityInfo",
    "severitySuccess",
    "contained",
  ] satisfies FormHelperTextClassKey[]
);

export default formHelperTextClasses;

/**
 * The class key of each severity, shared by `FormHelperText` and
 * `FormField`.
 */
export const severityClassKeys = {
  error: "severityError",
  warning: "severityWarning",
  info: "severityInfo",
  success: "severitySuccess",
} as const satisfies Record<FieldSeverity, keyof FormHelperTextClasses>;
