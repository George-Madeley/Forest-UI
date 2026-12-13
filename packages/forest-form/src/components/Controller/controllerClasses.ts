import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const controllerName = "ForestController" as const;

/**
 * HTML/CSS classes to access parts of the `Controller` component
 */
export interface ControllerClasses {
  /**
   * The root element, the field's `FormField`
   */
  root: string;
}

/**
 * Valid slot/state keys for `Controller` utility classes.
 */
export type ControllerClassKey = keyof ControllerClasses;

/**
 * Generate a utility class name for a given `Controller` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getControllerUtilityClass(slot: string): string {
  return generateUtilityClass(controllerName, slot);
}

/**
 * Utility class map for the `Controller` component.
 */
const controllerClasses: ControllerClasses = generateUtilityClasses(
  controllerName,
  ["root"] satisfies ControllerClassKey[]
);

export default controllerClasses;
