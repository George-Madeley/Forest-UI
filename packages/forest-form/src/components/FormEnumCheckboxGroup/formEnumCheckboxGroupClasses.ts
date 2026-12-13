import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formEnumCheckboxGroupName = "ForestFormEnumCheckboxGroup" as const;

/**
 * HTML/CSS classes to access parts of the `FormEnumCheckboxGroup` component
 */
export interface FormEnumCheckboxGroupClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormEnumCheckboxGroup` utility classes.
 */
export type FormEnumCheckboxGroupClassKey = keyof FormEnumCheckboxGroupClasses;

/**
 * Generate a utility class name for a given `FormEnumCheckboxGroup` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormEnumCheckboxGroupUtilityClass(slot: string): string {
  return generateUtilityClass(formEnumCheckboxGroupName, slot);
}

/**
 * Utility class map for the `FormEnumCheckboxGroup` component.
 */
const formEnumCheckboxGroupClasses: FormEnumCheckboxGroupClasses =
  generateUtilityClasses(formEnumCheckboxGroupName, [
    "root",
  ] satisfies FormEnumCheckboxGroupClassKey[]);

export default formEnumCheckboxGroupClasses;
