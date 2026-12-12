import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const macAddressFieldName = "ForestMacAddressField" as const;

/**
 * HTML/CSS classes to access parts of the `MacAddressField` component.
 */
export interface MacAddressFieldClasses {
  /**
   * The root `TextField` element.
   */
  root: string;
  /**
   * Applied to the root while the field shows that its value is invalid.
   */
  invalid: string;
}

/**
 * Valid slot/state keys for `MacAddressField` utility classes.
 */
export type MacAddressFieldClassKey = keyof MacAddressFieldClasses;

/**
 * Generate a utility class name for a given `MacAddressField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getMacAddressFieldUtilityClass(slot: string): string {
  return generateUtilityClass(macAddressFieldName, slot);
}

/**
 * Utility class map for the `MacAddressField` component.
 */
const macAddressFieldClasses: MacAddressFieldClasses = generateUtilityClasses(
  macAddressFieldName,
  ["root", "invalid"] satisfies MacAddressFieldClassKey[]
);

export default macAddressFieldClasses;
