import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formWeekdayPickerName = "ForestFormWeekdayPicker" as const;

/**
 * HTML/CSS classes to access parts of the `FormWeekdayPicker` component
 */
export interface FormWeekdayPickerClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormWeekdayPicker` utility classes.
 */
export type FormWeekdayPickerClassKey = keyof FormWeekdayPickerClasses;

/**
 * Generate a utility class name for a given `FormWeekdayPicker` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormWeekdayPickerUtilityClass(slot: string): string {
  return generateUtilityClass(formWeekdayPickerName, slot);
}

/**
 * Utility class map for the `FormWeekdayPicker` component.
 */
const formWeekdayPickerClasses: FormWeekdayPickerClasses =
  generateUtilityClasses(formWeekdayPickerName, [
    "root",
  ] satisfies FormWeekdayPickerClassKey[]);

export default formWeekdayPickerClasses;
