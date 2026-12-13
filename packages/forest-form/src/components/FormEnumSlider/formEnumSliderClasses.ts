import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formEnumSliderName = "ForestFormEnumSlider" as const;

/**
 * HTML/CSS classes to access parts of the `FormEnumSlider` component
 */
export interface FormEnumSliderClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormEnumSlider` utility classes.
 */
export type FormEnumSliderClassKey = keyof FormEnumSliderClasses;

/**
 * Generate a utility class name for a given `FormEnumSlider` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormEnumSliderUtilityClass(slot: string): string {
  return generateUtilityClass(formEnumSliderName, slot);
}

/**
 * Utility class map for the `FormEnumSlider` component.
 */
const formEnumSliderClasses: FormEnumSliderClasses = generateUtilityClasses(
  formEnumSliderName,
  ["root"] satisfies FormEnumSliderClassKey[]
);

export default formEnumSliderClasses;
