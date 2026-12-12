import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const weekdayPickerName = "ForestWeekdayPicker" as const;

/**
 * HTML/CSS classes to access parts of the `WeekdayPicker` component.
 */
export interface WeekdayPickerClasses {
  /**
   * The root element, the group of days.
   */
  root: string;
  /**
   * The root element when `variant="buttons"`.
   */
  buttons: string;
  /**
   * The root element when `variant="circles"`.
   */
  circles: string;
  /**
   * The root element when `variant="checkboxes"`.
   */
  checkboxes: string;
  /**
   * Each day's control: its toggle button, or its checkbox.
   */
  day: string;
  /**
   * The circle around each day's text when `variant="circles"`.
   */
  circle: string;
  /**
   * Each day's label, its text above the checkbox, when
   * `variant="checkboxes"`.
   */
  label: string;
}

/**
 * Valid slot/state keys for `WeekdayPicker` utility classes.
 */
export type WeekdayPickerClassKey = keyof WeekdayPickerClasses;

/**
 * Generate a utility class name for a given `WeekdayPicker` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getWeekdayPickerUtilityClass(slot: string): string {
  return generateUtilityClass(weekdayPickerName, slot);
}

/**
 * Utility class map for the `WeekdayPicker` component.
 */
const weekdayPickerClasses: WeekdayPickerClasses = generateUtilityClasses(
  weekdayPickerName,
  [
    "root",
    "buttons",
    "circles",
    "checkboxes",
    "day",
    "circle",
    "label",
  ] satisfies WeekdayPickerClassKey[]
);

export default weekdayPickerClasses;
