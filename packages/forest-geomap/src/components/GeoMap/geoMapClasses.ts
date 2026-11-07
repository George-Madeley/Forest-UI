import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const geoMapName = "ForestGeoMap" as const;

/**
 * HTML/CSS classes to access parts of the `GeoMap` component
 */
export interface GeoMapClasses {
  /**
   * The root of the `GeoMap` component
   */
  root: string;
  /**
   * The Leaflet map container
   */
  map: string;
  /**
   * The root of the `GeoMap` component while it has keyboard/mouse focus
   */
  focused: string;
  /**
   * The map container while a shape is being drawn
   */
  drawing: string;
  /**
   * A drag handle of an editable shape
   */
  handle: string;
  /**
   * A handle that inserts a vertex when dragged
   */
  handleMidpoint: string;
  /**
   * A selected vertex handle
   */
  handleSelected: string;
}

/**
 * Valid slot/state keys for `GeoMap` utility classes.
 */
export type GeoMapClassKey = keyof GeoMapClasses;

/**
 * Generate a utility class name for a given `GeoMap` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getGeoMapUtilityClass(slot: string): string {
  return generateUtilityClass(geoMapName, slot);
}

/**
 * Utility class map for the `GeoMap` component.
 */
const geoMapClasses: GeoMapClasses = generateUtilityClasses(geoMapName, [
  "root",
  "map",
  "focused",
  "drawing",
  "handle",
  "handleMidpoint",
  "handleSelected",
] satisfies GeoMapClassKey[]);

export default geoMapClasses;
