import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const geoMapCoordinatesName = "ForestGeoMapCoordinates" as const;

/**
 * HTML/CSS classes to access parts of the `GeoMapCoordinates` component
 */
export interface GeoMapCoordinatesClasses {
  /**
   * The root of the `GeoMapCoordinates` component
   */
  root: string;
  /**
   * The formatted position
   */
  position: string;
  /**
   * The zoom level
   */
  zoom: string;
}

/**
 * Valid slot/state keys for `GeoMapCoordinates` utility classes.
 */
export type GeoMapCoordinatesClassKey = keyof GeoMapCoordinatesClasses;

/**
 * Generate a utility class name for a given `GeoMapCoordinates` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getGeoMapCoordinatesUtilityClass(slot: string): string {
  return generateUtilityClass(geoMapCoordinatesName, slot);
}

/**
 * Utility class map for the `GeoMapCoordinates` component.
 */
const geoMapCoordinatesClasses: GeoMapCoordinatesClasses =
  generateUtilityClasses(geoMapCoordinatesName, [
    "root",
    "position",
    "zoom",
  ] satisfies GeoMapCoordinatesClassKey[]);

export default geoMapCoordinatesClasses;
