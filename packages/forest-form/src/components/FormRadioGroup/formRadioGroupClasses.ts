import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formRadioGroupName = "ForestFormRadioGroup" as const;

/**
 * HTML/CSS classes to access parts of the `FormRadioGroup` component
 */
export interface FormRadioGroupClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormRadioGroup` utility classes.
 */
export type FormRadioGroupClassKey = keyof FormRadioGroupClasses;

/**
 * Generate a utility class name for a given `FormRadioGroup` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormRadioGroupUtilityClass(slot: string): string {
  return generateUtilityClass(formRadioGroupName, slot);
}

/**
 * Utility class map for the `FormRadioGroup` component.
 */
const formRadioGroupClasses: FormRadioGroupClasses = generateUtilityClasses(
  formRadioGroupName,
  ["root"] satisfies FormRadioGroupClassKey[]
);

export default formRadioGroupClasses;
