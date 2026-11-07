import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const geoMapZoomControlName = "ForestGeoMapZoomControl" as const;

/**
 * HTML/CSS classes to access parts of the `GeoMapZoomControl` component
 */
export interface GeoMapZoomControlClasses {
  /**
   * The root of the `GeoMapZoomControl` component
   */
  root: string;
  /**
   * A zoom button
   */
  button: string;
}

/**
 * Valid slot/state keys for `GeoMapZoomControl` utility classes.
 */
export type GeoMapZoomControlClassKey = keyof GeoMapZoomControlClasses;

/**
 * Generate a utility class name for a given `GeoMapZoomControl` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getGeoMapZoomControlUtilityClass(slot: string): string {
  return generateUtilityClass(geoMapZoomControlName, slot);
}

/**
 * Utility class map for the `GeoMapZoomControl` component.
 */
const geoMapZoomControlClasses: GeoMapZoomControlClasses =
  generateUtilityClasses(geoMapZoomControlName, [
    "root",
    "button",
  ] satisfies GeoMapZoomControlClassKey[]);

export default geoMapZoomControlClasses;
