import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const geoMapControlName = "ForestGeoMapControl" as const;

/**
 * HTML/CSS classes to access parts of the `GeoMapControl` component.
 */
export interface GeoMapControlClasses {
  /**
   * The Leaflet control container the content is placed in.
   */
  root: string;
}

/**
 * Valid slot/state keys for `GeoMapControl` utility classes.
 */
export type GeoMapControlClassKey = keyof GeoMapControlClasses;

/**
 * Generate a utility class name for a given `GeoMapControl` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getGeoMapControlUtilityClass(slot: string): string {
  return generateUtilityClass(geoMapControlName, slot);
}

/**
 * Utility class map for the `GeoMapControl` component.
 */
const geoMapControlClasses: GeoMapControlClasses = generateUtilityClasses(
  geoMapControlName,
  ["root"] satisfies GeoMapControlClassKey[]
);

export default geoMapControlClasses;
