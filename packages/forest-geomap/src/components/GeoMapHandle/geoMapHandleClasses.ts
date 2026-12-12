import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const geoMapHandleName = "ForestGeoMapHandle" as const;

/**
 * HTML/CSS classes to access parts of the `GeoMapHandle` component.
 */
export interface GeoMapHandleClasses {
  /**
   * The handle's marker element.
   */
  root: string;
  /**
   * The marker of a midpoint handle.
   */
  midpoint: string;
  /**
   * The marker of a selected handle.
   */
  selected: string;
}

/**
 * Valid slot/state keys for `GeoMapHandle` utility classes.
 */
export type GeoMapHandleClassKey = keyof GeoMapHandleClasses;

/**
 * Generate a utility class name for a given `GeoMapHandle` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getGeoMapHandleUtilityClass(slot: string): string {
  return generateUtilityClass(geoMapHandleName, slot);
}

/**
 * Utility class map for the `GeoMapHandle` component.
 */
const geoMapHandleClasses: GeoMapHandleClasses = generateUtilityClasses(
  geoMapHandleName,
  ["root", "midpoint", "selected"] satisfies GeoMapHandleClassKey[]
);

export default geoMapHandleClasses;
