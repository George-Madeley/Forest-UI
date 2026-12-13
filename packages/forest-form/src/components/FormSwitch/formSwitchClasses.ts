import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const formSwitchName = "ForestFormSwitch" as const;

/**
 * HTML/CSS classes to access parts of the `FormSwitch` component
 */
export interface FormSwitchClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `FormSwitch` utility classes.
 */
export type FormSwitchClassKey = keyof FormSwitchClasses;

/**
 * Generate a utility class name for a given `FormSwitch` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFormSwitchUtilityClass(slot: string): string {
  return generateUtilityClass(formSwitchName, slot);
}

/**
 * Utility class map for the `FormSwitch` component.
 */
const formSwitchClasses: FormSwitchClasses = generateUtilityClasses(
  formSwitchName,
  ["root"] satisfies FormSwitchClassKey[]
);

export default formSwitchClasses;
