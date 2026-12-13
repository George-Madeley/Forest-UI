import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const notiProviderName = "ForestNotiProvider" as const;

/**
 * HTML/CSS classes to access parts of the `NotiProvider` component.
 */
export interface NotiProviderClasses {
  /**
   * The fixed staging area that stacks the notifications on screen; moved by
   * `scrollOffset`.
   */
  container: string;
  /**
   * The `Snackbar` root around each notification on screen.
   */
  snack: string;
}

/**
 * Valid slot/state keys for `NotiProvider` utility classes.
 */
export type NotiProviderClassKey = keyof NotiProviderClasses;

/**
 * Generate a utility class name for a given `NotiProvider` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getNotiProviderUtilityClass(slot: string): string {
  return generateUtilityClass(notiProviderName, slot);
}

/**
 * Utility class map for the `NotiProvider` component.
 */
const notiProviderClasses: NotiProviderClasses = generateUtilityClasses(
  notiProviderName,
  ["container", "snack"] satisfies NotiProviderClassKey[]
);

export default notiProviderClasses;
