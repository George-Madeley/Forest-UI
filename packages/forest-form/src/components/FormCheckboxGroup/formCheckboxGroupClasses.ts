import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formCheckboxGroupName = "ForestFormCheckboxGroup" as const;

/**
 * HTML/CSS classes to access parts of the `FormCheckboxGroup` component
 */
export interface FormCheckboxGroupClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormCheckboxGroup` utility classes.
 */
export type FormCheckboxGroupClassKey = keyof FormCheckboxGroupClasses;

/**
 * Generate a utility class name for a given `FormCheckboxGroup` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormCheckboxGroupUtilityClass(slot: string): string {
  return generateUtilityClass(formCheckboxGroupName, slot);
}

/**
 * Utility class map for the `FormCheckboxGroup` component.
 */
const formCheckboxGroupClasses: FormCheckboxGroupClasses =
  generateUtilityClasses(formCheckboxGroupName, [
    "root",
  ] satisfies FormCheckboxGroupClassKey[]);

export default formCheckboxGroupClasses;
