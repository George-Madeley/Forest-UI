import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formSliderName = "ForestFormSlider" as const;

/**
 * HTML/CSS classes to access parts of the `FormSlider` component
 */
export interface FormSliderClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormSlider` utility classes.
 */
export type FormSliderClassKey = keyof FormSliderClasses;

/**
 * Generate a utility class name for a given `FormSlider` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormSliderUtilityClass(slot: string): string {
  return generateUtilityClass(formSliderName, slot);
}

/**
 * Utility class map for the `FormSlider` component.
 */
const formSliderClasses: FormSliderClasses = generateUtilityClasses(
  formSliderName,
  ["root"] satisfies FormSliderClassKey[]
);

export default formSliderClasses;
