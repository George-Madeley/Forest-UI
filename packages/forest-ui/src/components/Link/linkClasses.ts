import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const linkName = "ForestLink" as const;

/**
 * HTML/CSS classes to access parts of the `Link` component.
 */
export interface LinkClasses {
  /**
   * The root `<a>` element.
   */
  root: string;
}

/**
 * Valid slot/state keys for `Link` utility classes.
 */
export type LinkClassKey = keyof LinkClasses;

/**
 * Generate a utility class name for a given `Link` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getLinkUtilityClass(slot: string): string {
  return generateUtilityClass(linkName, slot);
}

/**
 * Utility class map for the `Link` component.
 */
const linkClasses: LinkClasses = generateUtilityClasses(linkName, [
  "root",
] satisfies LinkClassKey[]);

export default linkClasses;
