import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const remoteIconName = "ForestRemoteIcon" as const;

/**
 * HTML/CSS classes to access parts of the `RemoteIcon` component
 */
export interface RemoteIconClasses {
  /**
   * The root of the `RemoteIcon` component
   */
  root: string;
}

/**
 * Valid slot/state keys for `RemoteIcon` utility classes.
 */
export type RemoteIconClassKey = keyof RemoteIconClasses;

/**
 * Generate a utility class name for a given `RemoteIcon` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getRemoteIconUtilityClass(slot: string): string {
  return generateUtilityClass(remoteIconName, slot);
}

/**
 * Utility class map for the `RemoteIcon` component.
 */
const remoteIconClasses: RemoteIconClasses = generateUtilityClasses(
  remoteIconName,
  ["root"] satisfies RemoteIconClassKey[]
);

export default remoteIconClasses;
