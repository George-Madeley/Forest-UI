import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const geoMapLayerControlName = "ForestGeoMapLayerControl" as const;

/**
 * HTML/CSS classes to access parts of the `GeoMapLayerControl` component
 */
export interface GeoMapLayerControlClasses {
  /**
   * The root of the `GeoMapLayerControl` component
   */
  root: string;
  /**
   * The button that opens the layer menu
   */
  button: string;
  /**
   * The layer menu
   */
  menu: string;
}

/**
 * Valid slot/state keys for `GeoMapLayerControl` utility classes.
 */
export type GeoMapLayerControlClassKey = keyof GeoMapLayerControlClasses;

/**
 * Generate a utility class name for a given `GeoMapLayerControl` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getGeoMapLayerControlUtilityClass(slot: string): string {
  return generateUtilityClass(geoMapLayerControlName, slot);
}

/**
 * Utility class map for the `GeoMapLayerControl` component.
 */
const geoMapLayerControlClasses: GeoMapLayerControlClasses =
  generateUtilityClasses(geoMapLayerControlName, [
    "root",
    "button",
    "menu",
  ] satisfies GeoMapLayerControlClassKey[]);

export default geoMapLayerControlClasses;
