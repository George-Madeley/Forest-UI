import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const themeSwitcherName = "ForestThemeSwitcher" as const;

/**
 * HTML/CSS classes to access parts of the `ThemeSwitcher` component.
 */
export interface ThemeSwitcherClasses {
  /**
   * The root `IconButton`.
   */
  root: string;
}

/**
 * Valid slot/state keys for `ThemeSwitcher` utility classes.
 */
export type ThemeSwitcherClassKey = keyof ThemeSwitcherClasses;

/**
 * Generate a utility class name for a given `ThemeSwitcher` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getThemeSwitcherUtilityClass(slot: string): string {
  return generateUtilityClass(themeSwitcherName, slot);
}

/**
 * Utility class map for the `ThemeSwitcher` component.
 */
const themeSwitcherClasses: ThemeSwitcherClasses = generateUtilityClasses(
  themeSwitcherName,
  ["root"] satisfies ThemeSwitcherClassKey[]
);

export default themeSwitcherClasses;
