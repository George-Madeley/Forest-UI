import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const buttonDropdownName = "ForestButtonDropdown" as const;

/**
 * HTML/CSS classes to access parts of the `ButtonDropdown` component.
 */
export interface ButtonDropdownClasses {
  /**
   * The group that holds the main button and the dropdown toggle.
   */
  root: string;
  /**
   * The main button, which runs the option that was chosen last.
   */
  button: string;
  /**
   * The toggle button that opens the menu of options.
   */
  toggle: string;
  /**
   * The menu of options. It is as wide as the group.
   */
  menu: string;
  /**
   * An option in the menu.
   */
  menuItem: string;
  /**
   * Applied to the main button when it shows only its icon, which is the `small` size.
   */
  iconOnly: string;
}

/**
 * Valid slot/state keys for `ButtonDropdown` utility classes.
 */
export type ButtonDropdownClassKey = keyof ButtonDropdownClasses;

/**
 * Generate a utility class name for a given `ButtonDropdown` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getButtonDropdownUtilityClass(slot: string): string {
  return generateUtilityClass(buttonDropdownName, slot);
}

/**
 * Utility class map for the `ButtonDropdown` component.
 */
const buttonDropdownClasses: ButtonDropdownClasses = generateUtilityClasses(
  buttonDropdownName,
  [
    "root",
    "button",
    "toggle",
    "menu",
    "menuItem",
    "iconOnly",
  ] satisfies ButtonDropdownClassKey[]
);

export default buttonDropdownClasses;
