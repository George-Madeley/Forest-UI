import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formGutterName = "ForestFormGutter" as const;

/**
 * HTML/CSS classes to access parts of the `FormGutter` component.
 */
export interface FormGutterClasses {
  /**
   * The root, around the bar and the content
   */
  root: string;
  /**
   * The bar beside the content
   */
  bar: string;
  /**
   * The wrapper around the content
   */
  content: string;
  /**
   * The root while the bar shows
   */
  active: string;
  /**
   * The root with the bar on the left
   */
  positionLeft: string;
  /**
   * The root with the bar on the right
   */
  positionRight: string;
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
}

/**
 * Valid slot/state keys for `FormGutter` utility classes.
 */
export type FormGutterClassKey = keyof FormGutterClasses;

/**
 * Generate a utility class name for a given `FormGutter` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormGutterUtilityClass(slot: string): string {
  return generateUtilityClass(formGutterName, slot);
}

/**
 * Utility class map for the `FormGutter` component.
 */
const formGutterClasses: FormGutterClasses = generateUtilityClasses(
  formGutterName,
  [
    "root",
    "bar",
    "content",
    "active",
    "positionLeft",
    "positionRight",
    "severityError",
    "severityWarning",
    "severityInfo",
    "severitySuccess",
  ] satisfies FormGutterClassKey[]
);

export default formGutterClasses;
