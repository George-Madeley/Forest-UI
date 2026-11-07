import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const geoMapDeviceName = "ForestGeoMapDevice" as const;

/**
 * HTML/CSS classes to access parts of the `GeoMapDevice` component
 */
export interface GeoMapDeviceClasses {
  /**
   * The root of the marker icon
   */
  root: string;
  /**
   * The root when `variant` is `"pin"`
   */
  pin: string;
  /**
   * The root when `variant` is `"puck"`
   */
  puck: string;
  /**
   * The root when `variant` is `"none"`
   */
  none: string;
  /**
   * The container of the icon content
   */
  icon: string;
  /**
   * The root while the map is following the device
   */
  focused: string;
  /**
   * The accuracy circle path
   */
  accuracy: string;
  /**
   * The trail path
   */
  trail: string;
}

/**
 * Valid slot/state keys for `GeoMapDevice` utility classes.
 */
export type GeoMapDeviceClassKey = keyof GeoMapDeviceClasses;

/**
 * Generate a utility class name for a given `GeoMapDevice` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getGeoMapDeviceUtilityClass(slot: string): string {
  return generateUtilityClass(geoMapDeviceName, slot);
}

/**
 * Utility class map for the `GeoMapDevice` component.
 */
const geoMapDeviceClasses: GeoMapDeviceClasses = generateUtilityClasses(
  geoMapDeviceName,
  [
    "root",
    "pin",
    "puck",
    "none",
    "icon",
    "focused",
    "accuracy",
    "trail",
  ] satisfies GeoMapDeviceClassKey[]
);

export default geoMapDeviceClasses;
