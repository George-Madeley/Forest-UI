import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formEnumToggleButtonGroupName =
  "ForestFormEnumToggleButtonGroup" as const;

/**
 * HTML/CSS classes to access parts of the `FormEnumToggleButtonGroup` component
 */
export interface FormEnumToggleButtonGroupClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormEnumToggleButtonGroup` utility classes.
 */
export type FormEnumToggleButtonGroupClassKey =
  keyof FormEnumToggleButtonGroupClasses;

/**
 * Generate a utility class name for a given `FormEnumToggleButtonGroup` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormEnumToggleButtonGroupUtilityClass(slot: string): string {
  return generateUtilityClass(formEnumToggleButtonGroupName, slot);
}

/**
 * Utility class map for the `FormEnumToggleButtonGroup` component.
 */
const formEnumToggleButtonGroupClasses: FormEnumToggleButtonGroupClasses =
  generateUtilityClasses(formEnumToggleButtonGroupName, [
    "root",
  ] satisfies FormEnumToggleButtonGroupClassKey[]);

export default formEnumToggleButtonGroupClasses;
