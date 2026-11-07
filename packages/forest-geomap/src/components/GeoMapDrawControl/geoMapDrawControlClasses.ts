import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const geoMapDrawControlName = "ForestGeoMapDrawControl" as const;

/**
 * HTML/CSS classes to access parts of the `GeoMapDrawControl` component
 */
export interface GeoMapDrawControlClasses {
  /**
   * The root of the `GeoMapDrawControl` component
   */
  root: string;
  /**
   * A button of the control
   */
  button: string;
  /**
   * The button that deletes the selected vertex
   */
  deleteVertex: string;
  /**
   * The button that clears all shapes
   */
  clear: string;
}

/**
 * Valid slot/state keys for `GeoMapDrawControl` utility classes.
 */
export type GeoMapDrawControlClassKey = keyof GeoMapDrawControlClasses;

/**
 * Generate a utility class name for a given `GeoMapDrawControl` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getGeoMapDrawControlUtilityClass(slot: string): string {
  return generateUtilityClass(geoMapDrawControlName, slot);
}

/**
 * Utility class map for the `GeoMapDrawControl` component.
 */
const geoMapDrawControlClasses: GeoMapDrawControlClasses =
  generateUtilityClasses(geoMapDrawControlName, [
    "root",
    "button",
    "deleteVertex",
    "clear",
  ] satisfies GeoMapDrawControlClassKey[]);

export default geoMapDrawControlClasses;
