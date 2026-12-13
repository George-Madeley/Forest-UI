import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formRatingName = "ForestFormRating" as const;

/**
 * HTML/CSS classes to access parts of the `FormRating` component
 */
export interface FormRatingClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormRating` utility classes.
 */
export type FormRatingClassKey = keyof FormRatingClasses;

/**
 * Generate a utility class name for a given `FormRating` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormRatingUtilityClass(slot: string): string {
  return generateUtilityClass(formRatingName, slot);
}

/**
 * Utility class map for the `FormRating` component.
 */
const formRatingClasses: FormRatingClasses = generateUtilityClasses(
  formRatingName,
  ["root"] satisfies FormRatingClassKey[]
);

export default formRatingClasses;
