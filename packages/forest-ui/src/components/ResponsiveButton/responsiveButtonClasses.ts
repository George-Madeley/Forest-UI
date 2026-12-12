import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The themed component name used for `ResponsiveButton`.
 */
export const responsiveButtonName = "ForestResponsiveButton" as const;

/**
 * HTML/CSS classes to access parts of the `ResponsiveButton` component.
 */
export interface ResponsiveButtonClasses {
  /**
   * The root `Button` element, applied in both the expanded and collapsed
   * (icon-only) states.
   */
  root: string;
  /**
   * The popup of the `Tooltip` wrapping the collapsed icon-only button.
   */
  tooltip: string;
  /**
   * Applied to the root `Button` element only when it is collapsed into an
   * icon-only button.
   */
  icon: string;
  /**
   * Applied to the root `Button` element when `neutral` is set.
   */
  neutral: string;
}

/**
 * Valid slot/state keys for `ResponsiveButton` utility classes.
 */
export type ResponsiveButtonClassKey = keyof ResponsiveButtonClasses;

/**
 * Returns the generated utility class for a given `ResponsiveButton` slot.
 *
 * @param slot - The slot name.
 * @returns The generated utility class name.
 */
export function getResponsiveButtonUtilityClass(slot: string): string {
  return generateUtilityClass(responsiveButtonName, slot);
}

/**
 * Utility class map for the `ResponsiveButton` component.
 */
const responsiveButtonClasses: ResponsiveButtonClasses = generateUtilityClasses(
  responsiveButtonName,
  ["root", "tooltip", "icon", "neutral"] satisfies ResponsiveButtonClassKey[]
);

export default responsiveButtonClasses;
