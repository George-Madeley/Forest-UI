import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formCheckboxName = "ForestFormCheckbox" as const;

/**
 * HTML/CSS classes to access parts of the `FormCheckbox` component
 */
export interface FormCheckboxClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormCheckbox` utility classes.
 */
export type FormCheckboxClassKey = keyof FormCheckboxClasses;

/**
 * Generate a utility class name for a given `FormCheckbox` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormCheckboxUtilityClass(slot: string): string {
  return generateUtilityClass(formCheckboxName, slot);
}

/**
 * Utility class map for the `FormCheckbox` component.
 */
const formCheckboxClasses: FormCheckboxClasses = generateUtilityClasses(
  formCheckboxName,
  ["root"] satisfies FormCheckboxClassKey[]
);

export default formCheckboxClasses;
