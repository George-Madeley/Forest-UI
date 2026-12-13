import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formSelectName = "ForestFormSelect" as const;

/**
 * HTML/CSS classes to access parts of the `FormSelect` component
 */
export interface FormSelectClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormSelect` utility classes.
 */
export type FormSelectClassKey = keyof FormSelectClasses;

/**
 * Generate a utility class name for a given `FormSelect` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormSelectUtilityClass(slot: string): string {
  return generateUtilityClass(formSelectName, slot);
}

/**
 * Utility class map for the `FormSelect` component.
 */
const formSelectClasses: FormSelectClasses = generateUtilityClasses(
  formSelectName,
  ["root"] satisfies FormSelectClassKey[]
);

export default formSelectClasses;
