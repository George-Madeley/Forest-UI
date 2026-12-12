import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const iconStatusName = "ForestIconStatus" as const;

/**
 * HTML/CSS classes to access parts of the `IconStatus` component
 */
export interface IconStatusClasses {
  /**
   * The root of the `IconStatus` component
   */
  root: string;
  /**
   * The container of the `IconStatus` icon container
   */
  icon: string;
  /**
   * The container of the `IconStatus` content container which wraps the heading
   * and caption containers
   */
  content: string;
  /**
   * The container of the `IconStatus` heading container
   */
  heading: string;
  /**
   * The container of the `IconStatus` caption container
   */
  caption: string;
  /**
   * The root of the `IconStatus` component if the `disabled` prop is set
   */
  disabled: string;
  /**
   * The root of the `IconStatus` component if the `size` is small
   */
  small: string;
  /**
   * The root of the `IconStatus` component if the `size` is medium
   */
  medium: string;
  /**
   * The root of the `IconStatus` component if the caption has several lines.
   */
  multiline: string;
  /**
   * The root of the `IconStatus` component when color is set to success
   */
  colorSuccess: string;
  /**
   * The root of the `IconStatus` component when color is set to warning
   */
  colorWarning: string;
  /**
   * The root of the `IconStatus` component when color is set to error
   */
  colorError: string;
  /**
   * The root of the `IconStatus` component when color is set to disabled
   */
  colorDisabled: string;
}

/**
 * Valid slot/state keys for `IconStatus` utility classes.
 */
export type IconStatusClassKey = keyof IconStatusClasses;

/**
 * Generate a utility class name for a given `IconStatus` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getIconStatusUtilityClass(slot: string): string {
  return generateUtilityClass(iconStatusName, slot);
}

/**
 * Misnamed alias of {@link getIconStatusUtilityClass}.
 *
 * @deprecated Use {@link getIconStatusUtilityClass} instead.
 */
export const getIconButtonUtilityClass = getIconStatusUtilityClass;

/**
 * Utility class map for the `IconStatus` component.
 */
const iconStatusClasses: IconStatusClasses = generateUtilityClasses(
  iconStatusName,
  [
    "root",
    "icon",
    "content",
    "heading",
    "caption",
    "disabled",
    "small",
    "medium",
    "multiline",
    "colorSuccess",
    "colorWarning",
    "colorError",
    "colorDisabled",
  ] satisfies IconStatusClassKey[]
);

export default iconStatusClasses;
