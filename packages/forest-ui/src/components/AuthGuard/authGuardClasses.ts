import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const authGuardName = "ForestAuthGuard" as const;

/**
 * HTML/CSS classes to access parts of the `AuthGuard` component
 */
export interface AuthGuardClasses {
  /**
   * The default fallback, shown while signing in is checked or redirecting
   */
  fallback: string;
  /**
   * The default fallback's spinner
   */
  progress: string;
}

/**
 * Valid slot/state keys for `AuthGuard` utility classes.
 */
export type AuthGuardClassKey = keyof AuthGuardClasses;

/**
 * Generate a utility class name for a given `AuthGuard` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getAuthGuardUtilityClass(slot: string): string {
  return generateUtilityClass(authGuardName, slot);
}

/**
 * Utility class map for the `AuthGuard` component.
 */
const authGuardClasses: AuthGuardClasses = generateUtilityClasses(
  authGuardName,
  ["fallback", "progress"] satisfies AuthGuardClassKey[]
);

export default authGuardClasses;
