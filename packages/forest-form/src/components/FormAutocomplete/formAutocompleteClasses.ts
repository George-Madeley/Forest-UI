import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formAutocompleteName = "ForestFormAutocomplete" as const;

/**
 * HTML/CSS classes to access parts of the `FormAutocomplete` component
 */
export interface FormAutocompleteClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormAutocomplete` utility classes.
 */
export type FormAutocompleteClassKey = keyof FormAutocompleteClasses;

/**
 * Generate a utility class name for a given `FormAutocomplete` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormAutocompleteUtilityClass(slot: string): string {
  return generateUtilityClass(formAutocompleteName, slot);
}

/**
 * Utility class map for the `FormAutocomplete` component.
 */
const formAutocompleteClasses: FormAutocompleteClasses = generateUtilityClasses(
  formAutocompleteName,
  ["root"] satisfies FormAutocompleteClassKey[]
);

export default formAutocompleteClasses;
