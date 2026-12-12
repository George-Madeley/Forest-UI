import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const phoneFieldName = "ForestPhoneField" as const;

/**
 * HTML/CSS classes to access parts of the `PhoneField` component.
 */
export interface PhoneFieldClasses {
  /**
   * The root `TextField` element of the `PhoneField` component.
   */
  root: string;
  /**
   * The `InputAdornment` wrapping the country dial-code selector.
   */
  adornment: string;
  /**
   * The country dial-code `Select` element.
   */
  countrySelect: string;
  /**
   * A single country option within the country dial-code selector's
   * dropdown.
   */
  countryOption: string;
  /**
   * A country's flag, in the selector and in each option.
   */
  flag: string;
  /**
   * Applied to the root of the `PhoneField` component if the `disabled`
   * prop is set.
   */
  disabled: string;
}

/**
 * Valid slot/state keys for `PhoneField` utility classes.
 */
export type PhoneFieldClassKey = keyof PhoneFieldClasses;

/**
 * Generate a utility class name for a given `PhoneField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getPhoneFieldUtilityClass(slot: string): string {
  return generateUtilityClass(phoneFieldName, slot);
}

/**
 * Utility class map for the `PhoneField` component.
 */
const phoneFieldClasses: PhoneFieldClasses = generateUtilityClasses(
  phoneFieldName,
  [
    "root",
    "adornment",
    "countrySelect",
    "countryOption",
    "flag",
    "disabled",
  ] satisfies PhoneFieldClassKey[]
);

export default phoneFieldClasses;
