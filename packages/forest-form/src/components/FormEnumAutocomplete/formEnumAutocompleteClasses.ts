import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formEnumAutocompleteName = "ForestFormEnumAutocomplete" as const;

/**
 * HTML/CSS classes to access parts of the `FormEnumAutocomplete` component
 */
export interface FormEnumAutocompleteClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormEnumAutocomplete` utility classes.
 */
export type FormEnumAutocompleteClassKey = keyof FormEnumAutocompleteClasses;

/**
 * Generate a utility class name for a given `FormEnumAutocomplete` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormEnumAutocompleteUtilityClass(slot: string): string {
  return generateUtilityClass(formEnumAutocompleteName, slot);
}

/**
 * Utility class map for the `FormEnumAutocomplete` component.
 */
const formEnumAutocompleteClasses: FormEnumAutocompleteClasses =
  generateUtilityClasses(formEnumAutocompleteName, [
    "root",
  ] satisfies FormEnumAutocompleteClassKey[]);

export default formEnumAutocompleteClasses;
