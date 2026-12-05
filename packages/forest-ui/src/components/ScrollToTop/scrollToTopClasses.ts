import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const scrollToTopName = "ForestScrollToTop" as const;

/**
 * HTML/CSS classes to access parts of the `ScrollToTop` component.
 */
export interface ScrollToTopClasses {
  /**
   * The root `IconButton` element of the `ScrollToTop` component.
   */
  root: string;
}

/**
 * Valid slot/state keys for `ScrollToTop` utility classes.
 */
export type ScrollToTopClassKey = keyof ScrollToTopClasses;

/**
 * Generate a utility class name for a given `ScrollToTop` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getScrollToTopUtilityClass(slot: string): string {
  return generateUtilityClass(scrollToTopName, slot);
}

/**
 * Utility class map for the `ScrollToTop` component.
 */
const scrollToTopClasses: ScrollToTopClasses = generateUtilityClasses(
  scrollToTopName,
  ["root"] satisfies ScrollToTopClassKey[]
);

export default scrollToTopClasses;
