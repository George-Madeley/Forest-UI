import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formFieldName = "ForestFormField" as const;

/**
 * HTML/CSS classes to access parts of the `FormField` component
 */
export interface FormFieldClasses {
  /**
   * The root element, which holds the field's id
   */
  root: string;
  /**
   * The `<label>` passed to the `InfoLabel`
   */
  label: string;
  /**
   * The wrapper around the field's input
   */
  input: string;
  /**
   * The helper text under the field
   */
  helperText: string;
  /**
   * The root when the label lines up with the middle of the field
   */
  labelAlignCenter: string;
  /**
   * The root when the label lines up with the top of the field
   */
  labelAlignStart: string;
  /**
   * The root of a field with an `error` severity
   */
  severityError: string;
  /**
   * The root of a field with a `warning` severity
   */
  severityWarning: string;
  /**
   * The root of a field with an `info` severity
   */
  severityInfo: string;
  /**
   * The root of a field with a `success` severity
   */
  severitySuccess: string;
  /**
   * The root while its value differs from its default, with `showDirty`
   */
  dirty: string;
  /**
   * The root while a deep link highlights it
   */
  highlighted: string;
  /**
   * The `FormGutter` around the field, with `showDirty`
   */
  gutter: string;
  /**
   * The wrapper around the input, beside the reset button, with `showDirty`
   * and `hideInfo`
   */
  control: string;
  /**
   * The space beside the input that holds the reset button, with `showDirty`
   */
  resetSlot: string;
  /**
   * The button that resets a changed value
   */
  reset: string;
}

/**
 * Valid slot/state keys for `FormField` utility classes.
 */
export type FormFieldClassKey = keyof FormFieldClasses;

/**
 * Generate a utility class name for a given `FormField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormFieldUtilityClass(slot: string): string {
  return generateUtilityClass(formFieldName, slot);
}

/**
 * Utility class map for the `FormField` component.
 */
const formFieldClasses: FormFieldClasses = generateUtilityClasses(
  formFieldName,
  [
    "root",
    "label",
    "input",
    "helperText",
    "labelAlignCenter",
    "labelAlignStart",
    "severityError",
    "severityWarning",
    "severityInfo",
    "severitySuccess",
    "dirty",
    "highlighted",
    "gutter",
    "control",
    "resetSlot",
    "reset",
  ] satisfies FormFieldClassKey[]
);

export default formFieldClasses;
