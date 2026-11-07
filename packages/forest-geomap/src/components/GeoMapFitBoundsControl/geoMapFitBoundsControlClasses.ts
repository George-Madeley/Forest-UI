import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const geoMapFitBoundsControlName =
  "ForestGeoMapFitBoundsControl" as const;

/**
 * HTML/CSS classes to access parts of the `GeoMapFitBoundsControl` component
 */
export interface GeoMapFitBoundsControlClasses {
  /**
   * The root of the `GeoMapFitBoundsControl` component
   */
  root: string;
  /**
   * A button of the control
   */
  button: string;
}

/**
 * Valid slot/state keys for `GeoMapFitBoundsControl` utility classes.
 */
export type GeoMapFitBoundsControlClassKey =
  keyof GeoMapFitBoundsControlClasses;

/**
 * Generate a utility class name for a given `GeoMapFitBoundsControl` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getGeoMapFitBoundsControlUtilityClass(slot: string): string {
  return generateUtilityClass(geoMapFitBoundsControlName, slot);
}

/**
 * Utility class map for the `GeoMapFitBoundsControl` component.
 */
const geoMapFitBoundsControlClasses: GeoMapFitBoundsControlClasses =
  generateUtilityClasses(geoMapFitBoundsControlName, [
    "root",
    "button",
  ] satisfies GeoMapFitBoundsControlClassKey[]);

export default geoMapFitBoundsControlClasses;
