import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formCoordinateFieldName = "ForestFormCoordinateField" as const;

/**
 * HTML/CSS classes to access parts of the `FormCoordinateField` component
 */
export interface FormCoordinateFieldClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
  /**
   * The group around the inputs of the `DMS` and `DDM` formats
   */
  group: string;
}

/**
 * Valid slot/state keys for `FormCoordinateField` utility classes.
 */
export type FormCoordinateFieldClassKey = keyof FormCoordinateFieldClasses;

/**
 * Generate a utility class name for a given `FormCoordinateField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormCoordinateFieldUtilityClass(slot: string): string {
  return generateUtilityClass(formCoordinateFieldName, slot);
}

/**
 * Utility class map for the `FormCoordinateField` component.
 */
const formCoordinateFieldClasses: FormCoordinateFieldClasses =
  generateUtilityClasses(formCoordinateFieldName, [
    "root",
    "group",
  ] satisfies FormCoordinateFieldClassKey[]);

export default formCoordinateFieldClasses;
