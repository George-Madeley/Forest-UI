import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formControllerName = "ForestFormController" as const;

/**
 * HTML/CSS classes to access parts of the `FormController` component
 */
export interface FormControllerClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormController` utility classes.
 */
export type FormControllerClassKey = keyof FormControllerClasses;

/**
 * Generate a utility class name for a given `FormController` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormControllerUtilityClass(slot: string): string {
  return generateUtilityClass(formControllerName, slot);
}

/**
 * Utility class map for the `FormController` component.
 */
const formControllerClasses: FormControllerClasses = generateUtilityClasses(
  formControllerName,
  ["root"] satisfies FormControllerClassKey[]
);

export default formControllerClasses;
