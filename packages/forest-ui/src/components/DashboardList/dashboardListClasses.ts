import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * Component name used as the utility-class prefix for dashboard list slots.
 *
 * Example generated class: `ForestDashboardList-root`.
 */
export const dashboardListName = "ForestDashboardList" as const;

/**
 * CSS utility-class contract for `DashboardList` slots and state modifiers.
 */
export interface DashboardListClasses {
  /**
   * Root list container class.
   */
  root: string;
  /**
   * Section header/subheader class.
   */
  header: string;
  /**
   * Divider row class.
   */
  divider: string;
  /**
   * Popover/flyout mode modifier class.
   */
  popover: string;
  /**
   * Depth level 0 modifier class.
   */
  depth0: string;
  /**
   * Depth level 1 modifier class.
   */
  depth1: string;
  /**
   * Depth level 2 modifier class.
   */
  depth2: string;
  /**
   * Depth level 3+ modifier class.
   */
  depth3: string;
  /**
   * Modifier class when icons are hidden.
   */
  hiddenIcons: string;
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
 * Valid slot/state keys for dashboard list utility classes.
 */
export type DashboardListClassKey = keyof DashboardListClasses;

/**
 * Returns a utility class name for a given dashboard-list slot/state key.
 *
 * @param slot - Slot or state key (for example `"root"` or `"depth1"`).
 * @returns Fully qualified utility class string.
 *
 * @example
 * `getDashboardListUtilityClass("header")`
 * // => "ForestDashboardList-header"
 */
export function getDashboardListUtilityClass(slot: string): string {
  return generateUtilityClass(dashboardListName, slot);
}

/**
 * Pre-generated utility classes for `DashboardList`.
 */
const dashboardListClasses: DashboardListClasses = generateUtilityClasses(
  dashboardListName,
  [
    "root",
    "header",
    "divider",
    "popover",
    "depth0",
    "depth1",
    "depth2",
    "depth3",
    "hiddenIcons",
    "sizeSmall",
    "sizeMedium",
    "variantRail",
  ] satisfies DashboardListClassKey[]
);

/**
 * Default exported map of dashboard list utility classes.
 */
export default dashboardListClasses;
