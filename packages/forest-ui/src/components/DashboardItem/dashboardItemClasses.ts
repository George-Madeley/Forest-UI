import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * Component name used as the utility-class prefix for dashboard item slots.
 *
 * Example generated class: `ForestDashboardItem-root`.
 */
export const dashboardItemName = "ForestDashboardItem" as const;

/**
 * CSS utility-class contract for all `DashboardItem` slots and state modifiers.
 *
 * Each property maps to a generated class name from MUI utility-class helpers.
 */
export interface DashboardItemClasses {
  /**
   * Root `<li>` container class.
   */
  root: string;
  /**
   * Interactive row/button class.
   */
  button: string;
  /**
   * Wrapper around icon/avatar content.
   */
  iconContainer: string;
  /**
   * Icon content container class.
   */
  icon: string;
  /**
   * Avatar fallback class (initials badge).
   */
  avatar: string;
  /**
   * Mini-drawer label class.
   */
  title: string;
  /**
   * Primary text label class.
   */
  text: string;
  /**
   * Expand/collapse chevron class.
   */
  chevron: string;
  /**
   * Nested flyout/popover container class.
   */
  nestedPopover: string;
  /**
   * Selected state modifier class.
   */
  selected: string;
  /**
   * Disabled state modifier class.
   */
  disabled: string;
  /**
   * Popover rendering mode modifier class.
   */
  popover: string;
  /**
   * Modifier class when icons are hidden.
   */
  hideIcons: string;
  /**
   * Small-size density modifier class.
   */
  sizeSmall: string;
  /**
   * Medium-size density modifier class.
   */
  sizeMedium: string;
  /**
   * Root class with the dashboard's `"rail"` variant.
   */
  variantRail: string;
}

/**
 * Valid slot/state keys for dashboard item utility classes.
 */
export type DashboardItemClassKey = keyof DashboardItemClasses;

/**
 * Returns a utility class name for a given dashboard-item slot/state key.
 *
 * @param slot - Slot or state name (for example `"root"` or `"selected"`).
 * @returns Fully qualified utility class name.
 *
 * @example
 * `getDashboardItemUtilityClass("root")`
 * // => "ForestDashboardItem-root"
 */
export function getDashboardItemUtilityClass(slot: string): string {
  return generateUtilityClass(dashboardItemName, slot);
}

/**
 * Pre-generated utility classes for `DashboardItem`.
 *
 * Uses MUI's `generateUtilityClasses` to create stable class names for all
 * declared slots and state modifiers.
 */
const dashboardItemClasses: DashboardItemClasses = generateUtilityClasses(
  dashboardItemName,
  [
    "root",
    "button",
    "iconContainer",
    "icon",
    "avatar",
    "title",
    "text",
    "chevron",
    "nestedPopover",
    "selected",
    "disabled",
    "popover",
    "hideIcons",
    "sizeSmall",
    "sizeMedium",
    "variantRail",
  ] satisfies DashboardItemClassKey[]
);

/**
 * Default exported map of all dashboard item utility classes.
 */
export default dashboardItemClasses;
