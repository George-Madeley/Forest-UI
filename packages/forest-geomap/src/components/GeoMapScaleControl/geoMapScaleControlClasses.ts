import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const geoMapScaleControlName = "ForestGeoMapScaleControl" as const;

/**
 * HTML/CSS classes to access parts of the `GeoMapScaleControl` component
 */
export interface GeoMapScaleControlClasses {
  /**
   * The root of the `GeoMapScaleControl` component
   */
  root: string;
  /**
   * A scale bar
   */
  bar: string;
}

/**
 * Valid slot/state keys for `GeoMapScaleControl` utility classes.
 */
export type GeoMapScaleControlClassKey = keyof GeoMapScaleControlClasses;

/**
 * Generate a utility class name for a given `GeoMapScaleControl` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getGeoMapScaleControlUtilityClass(slot: string): string {
  return generateUtilityClass(geoMapScaleControlName, slot);
}

/**
 * Utility class map for the `GeoMapScaleControl` component.
 */
const geoMapScaleControlClasses: GeoMapScaleControlClasses =
  generateUtilityClasses(geoMapScaleControlName, [
    "root",
    "bar",
  ] satisfies GeoMapScaleControlClassKey[]);

export default geoMapScaleControlClasses;
