import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const geoMapOfflineListName = "ForestGeoMapOfflineList" as const;

/**
 * HTML/CSS classes to access parts of the `GeoMapOfflineList` component
 */
export interface GeoMapOfflineListClasses {
  /**
   * The root of the `GeoMapOfflineList` component
   */
  root: string;
  /**
   * A saved layer
   */
  item: string;
  /**
   * The message shown when nothing is saved
   */
  empty: string;
  /**
   * The storage usage summary
   */
  storage: string;
}

/**
 * Valid slot/state keys for `GeoMapOfflineList` utility classes.
 */
export type GeoMapOfflineListClassKey = keyof GeoMapOfflineListClasses;

/**
 * Generate a utility class name for a given `GeoMapOfflineList` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getGeoMapOfflineListUtilityClass(slot: string): string {
  return generateUtilityClass(geoMapOfflineListName, slot);
}

/**
 * Utility class map for the `GeoMapOfflineList` component.
 */
const geoMapOfflineListClasses: GeoMapOfflineListClasses =
  generateUtilityClasses(geoMapOfflineListName, [
    "root",
    "item",
    "empty",
    "storage",
  ] satisfies GeoMapOfflineListClassKey[]);

export default geoMapOfflineListClasses;
