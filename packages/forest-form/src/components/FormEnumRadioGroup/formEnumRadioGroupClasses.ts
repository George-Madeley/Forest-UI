import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formEnumRadioGroupName = "ForestFormEnumRadioGroup" as const;

/**
 * HTML/CSS classes to access parts of the `FormEnumRadioGroup` component
 */
export interface FormEnumRadioGroupClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormEnumRadioGroup` utility classes.
 */
export type FormEnumRadioGroupClassKey = keyof FormEnumRadioGroupClasses;

/**
 * Generate a utility class name for a given `FormEnumRadioGroup` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormEnumRadioGroupUtilityClass(slot: string): string {
  return generateUtilityClass(formEnumRadioGroupName, slot);
}

/**
 * Utility class map for the `FormEnumRadioGroup` component.
 */
const formEnumRadioGroupClasses: FormEnumRadioGroupClasses =
  generateUtilityClasses(formEnumRadioGroupName, [
    "root",
  ] satisfies FormEnumRadioGroupClassKey[]);

export default formEnumRadioGroupClasses;
