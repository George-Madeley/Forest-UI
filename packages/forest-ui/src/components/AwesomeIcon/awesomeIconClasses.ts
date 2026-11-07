import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const awesomeIconName = "ForestAwesomeIcon" as const;

/**
 * HTML/CSS classes to access parts of the `AwesomeIcon` component
 */
export interface AwesomeIconClasses {
  /**
   * The root of the `AwesomeIcon` component
   */
  root: string;
}

/**
 * Valid slot/state keys for `AwesomeIcon` utility classes.
 */
export type AwesomeIconClassKey = keyof AwesomeIconClasses;

/**
 * Generate a utility class name for a given `AwesomeIcon` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getAwesomeIconUtilityClass(slot: string): string {
  return generateUtilityClass(awesomeIconName, slot);
}

/**
 * Utility class map for the `AwesomeIcon` component.
 */
const awesomeIconClasses: AwesomeIconClasses = generateUtilityClasses(
  awesomeIconName,
  ["root"] satisfies AwesomeIconClassKey[]
);

export default awesomeIconClasses;
