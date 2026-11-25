import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const placeholderName = "ForestPlaceholder" as const;

/**
 * HTML/CSS classes to access parts of the `Placeholder` component.
 */
export interface PlaceholderClasses {
  /**
   * The root element.
   */
  root: string;
}

/**
 * Valid slot/state keys for `Placeholder` utility classes.
 */
export type PlaceholderClassKey = keyof PlaceholderClasses;

/**
 * Generate a utility class name for a given `Placeholder` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getPlaceholderUtilityClass(slot: string): string {
  return generateUtilityClass(placeholderName, slot);
}

/**
 * Utility class map for the `Placeholder` component.
 */
const placeholderClasses: PlaceholderClasses = generateUtilityClasses(
  placeholderName,
  ["root"] satisfies PlaceholderClassKey[]
);

export default placeholderClasses;
