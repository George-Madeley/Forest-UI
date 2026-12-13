import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formToggleButtonGroupName = "ForestFormToggleButtonGroup" as const;

/**
 * HTML/CSS classes to access parts of the `FormToggleButtonGroup` component
 */
export interface FormToggleButtonGroupClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormToggleButtonGroup` utility classes.
 */
export type FormToggleButtonGroupClassKey = keyof FormToggleButtonGroupClasses;

/**
 * Generate a utility class name for a given `FormToggleButtonGroup` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormToggleButtonGroupUtilityClass(slot: string): string {
  return generateUtilityClass(formToggleButtonGroupName, slot);
}

/**
 * Utility class map for the `FormToggleButtonGroup` component.
 */
const formToggleButtonGroupClasses: FormToggleButtonGroupClasses =
  generateUtilityClasses(formToggleButtonGroupName, [
    "root",
  ] satisfies FormToggleButtonGroupClassKey[]);

export default formToggleButtonGroupClasses;
