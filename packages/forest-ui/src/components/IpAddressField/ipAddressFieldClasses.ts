import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const ipAddressFieldName = "ForestIpAddressField" as const;

/**
 * HTML/CSS classes to access parts of the `IpAddressField` component.
 */
export interface IpAddressFieldClasses {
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
 * Valid slot/state keys for `IpAddressField` utility classes.
 */
export type IpAddressFieldClassKey = keyof IpAddressFieldClasses;

/**
 * Generate a utility class name for a given `IpAddressField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getIpAddressFieldUtilityClass(slot: string): string {
  return generateUtilityClass(ipAddressFieldName, slot);
}

/**
 * Utility class map for the `IpAddressField` component.
 */
const ipAddressFieldClasses: IpAddressFieldClasses = generateUtilityClasses(
  ipAddressFieldName,
  ["root", "invalid"] satisfies IpAddressFieldClassKey[]
);

export default ipAddressFieldClasses;
