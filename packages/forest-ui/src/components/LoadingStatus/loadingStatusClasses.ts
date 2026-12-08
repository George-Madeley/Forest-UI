import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const loadingStatusName = "ForestLoadingStatus" as const;

/**
 * HTML/CSS classes to access parts of the `LoadingStatus` component.
 */
export interface LoadingStatusClasses {
  /**
   * The root element.
   */
  root: string;
  /**
   * The progress element.
   */
  progress: string;
  /**
   * The value element.
   */
  value: string;
}

/**
 * Valid slot/state keys for `LoadingStatus` utility classes.
 */
export type LoadingStatusClassKey = keyof LoadingStatusClasses;

/**
 * Generate a utility class name for a given `LoadingStatus` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getLoadingStatusUtilityClass(slot: string): string {
  return generateUtilityClass(loadingStatusName, slot);
}

/**
 * Utility class map for the `LoadingStatus` component.
 */
const loadingStatusClasses: LoadingStatusClasses = generateUtilityClasses(
  loadingStatusName,
  ["root", "progress", "value"] satisfies LoadingStatusClassKey[]
);

export default loadingStatusClasses;
