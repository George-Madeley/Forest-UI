import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const geoMapFocusControlName = "ForestGeoMapFocusControl" as const;

/**
 * HTML/CSS classes to access parts of the `GeoMapFocusControl` component
 */
export interface GeoMapFocusControlClasses {
  /**
   * The root of the `GeoMapFocusControl` component
   */
  root: string;
  /**
   * The toggle button
   */
  button: string;
  /**
   * The root while the device is focused
   */
  focused: string;
}

/**
 * Valid slot/state keys for `GeoMapFocusControl` utility classes.
 */
export type GeoMapFocusControlClassKey = keyof GeoMapFocusControlClasses;

/**
 * Generate a utility class name for a given `GeoMapFocusControl` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getGeoMapFocusControlUtilityClass(slot: string): string {
  return generateUtilityClass(geoMapFocusControlName, slot);
}

/**
 * Utility class map for the `GeoMapFocusControl` component.
 */
const geoMapFocusControlClasses: GeoMapFocusControlClasses =
  generateUtilityClasses(geoMapFocusControlName, [
    "root",
    "button",
    "focused",
  ] satisfies GeoMapFocusControlClassKey[]);

export default geoMapFocusControlClasses;
