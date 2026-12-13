import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formEnumSelectName = "ForestFormEnumSelect" as const;

/**
 * HTML/CSS classes to access parts of the `FormEnumSelect` component
 */
export interface FormEnumSelectClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormEnumSelect` utility classes.
 */
export type FormEnumSelectClassKey = keyof FormEnumSelectClasses;

/**
 * Generate a utility class name for a given `FormEnumSelect` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormEnumSelectUtilityClass(slot: string): string {
  return generateUtilityClass(formEnumSelectName, slot);
}

/**
 * Utility class map for the `FormEnumSelect` component.
 */
const formEnumSelectClasses: FormEnumSelectClasses = generateUtilityClasses(
  formEnumSelectName,
  ["root"] satisfies FormEnumSelectClassKey[]
);

export default formEnumSelectClasses;
