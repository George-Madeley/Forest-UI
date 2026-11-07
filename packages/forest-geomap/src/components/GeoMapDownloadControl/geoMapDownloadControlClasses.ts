import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const geoMapDownloadControlName = "ForestGeoMapDownloadControl" as const;

/**
 * HTML/CSS classes to access parts of the `GeoMapDownloadControl` component
 */
export interface GeoMapDownloadControlClasses {
  /**
   * The root of the `GeoMapDownloadControl` component
   */
  root: string;
  /**
   * The button that opens the panel
   */
  button: string;
  /**
   * The panel with the download options
   */
  panel: string;
}

/**
 * Valid slot/state keys for `GeoMapDownloadControl` utility classes.
 */
export type GeoMapDownloadControlClassKey = keyof GeoMapDownloadControlClasses;

/**
 * Generate a utility class name for a given `GeoMapDownloadControl` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getGeoMapDownloadControlUtilityClass(slot: string): string {
  return generateUtilityClass(geoMapDownloadControlName, slot);
}

/**
 * Utility class map for the `GeoMapDownloadControl` component.
 */
const geoMapDownloadControlClasses: GeoMapDownloadControlClasses =
  generateUtilityClasses(geoMapDownloadControlName, [
    "root",
    "button",
    "panel",
  ] satisfies GeoMapDownloadControlClassKey[]);

export default geoMapDownloadControlClasses;
