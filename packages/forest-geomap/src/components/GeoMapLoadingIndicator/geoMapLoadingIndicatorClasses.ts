import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const geoMapLoadingIndicatorName =
  "ForestGeoMapLoadingIndicator" as const;

/**
 * HTML/CSS classes to access parts of the `GeoMapLoadingIndicator` component
 */
export interface GeoMapLoadingIndicatorClasses {
  /**
   * The root of the `GeoMapLoadingIndicator` component
   */
  root: string;
  /**
   * The root when placed along the top of the map
   */
  positionTop: string;
  /**
   * The root when placed along the bottom of the map
   */
  positionBottom: string;
}

/**
 * Valid slot/state keys for `GeoMapLoadingIndicator` utility classes.
 */
export type GeoMapLoadingIndicatorClassKey =
  keyof GeoMapLoadingIndicatorClasses;

/**
 * Generate a utility class name for a given `GeoMapLoadingIndicator` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getGeoMapLoadingIndicatorUtilityClass(slot: string): string {
  return generateUtilityClass(geoMapLoadingIndicatorName, slot);
}

/**
 * Utility class map for the `GeoMapLoadingIndicator` component.
 */
const geoMapLoadingIndicatorClasses: GeoMapLoadingIndicatorClasses =
  generateUtilityClasses(geoMapLoadingIndicatorName, [
    "root",
    "positionTop",
    "positionBottom",
  ] satisfies GeoMapLoadingIndicatorClassKey[]);

export default geoMapLoadingIndicatorClasses;
