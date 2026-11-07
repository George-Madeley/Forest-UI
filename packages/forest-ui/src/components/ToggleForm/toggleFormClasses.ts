import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The themed component name used for `ToggleForm`.
 */
export const toggleFormName = "ForestToggleForm" as const;

/**
 * HTML/CSS classes to access parts of the `ToggleForm` component.
 */
export interface ToggleFormClasses {
  /**
   * The root `Stack` element.
   */
  root: string;
  /**
   * The `Collapse` element wrapping the content.
   */
  collapse: string;
  /**
   * The `Stack` wrapping the children inside the collapse area.
   */
  content: string;
  /**
   * The root element when `variant` is `"standard"`.
   */
  standard: string;
  /**
   * The root element when `variant` is `"outlined"`.
   */
  outlined: string;
  /**
   * The root element when `variant` is `"sectioned"`.
   */
  sectioned: string;
}

/**
 * Valid slot/state keys for `ToggleForm` utility classes.
 */
export type ToggleFormClassKey = keyof ToggleFormClasses;

/**
 * Returns the generated utility class for a given `ToggleForm` slot.
 *
 * @param slot - The slot name.
 * @returns The generated utility class name.
 */
export function getToggleFormUtilityClass(slot: string): string {
  return generateUtilityClass(toggleFormName, slot);
}

/**
 * Utility class map for the `ToggleForm` component.
 */
const toggleFormClasses: ToggleFormClasses = generateUtilityClasses(
  toggleFormName,
  [
    "root",
    "collapse",
    "content",
    "standard",
    "outlined",
    "sectioned",
  ] satisfies ToggleFormClassKey[]
);

export default toggleFormClasses;
