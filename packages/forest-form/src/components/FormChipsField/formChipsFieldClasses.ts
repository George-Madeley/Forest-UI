import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formChipsFieldName = "ForestFormChipsField" as const;

/**
 * HTML/CSS classes to access parts of the `FormChipsField` component
 */
export interface FormChipsFieldClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormChipsField` utility classes.
 */
export type FormChipsFieldClassKey = keyof FormChipsFieldClasses;

/**
 * Generate a utility class name for a given `FormChipsField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormChipsFieldUtilityClass(slot: string): string {
  return generateUtilityClass(formChipsFieldName, slot);
}

/**
 * Utility class map for the `FormChipsField` component.
 */
const formChipsFieldClasses: FormChipsFieldClasses = generateUtilityClasses(
  formChipsFieldName,
  ["root"] satisfies FormChipsFieldClassKey[]
);

export default formChipsFieldClasses;
