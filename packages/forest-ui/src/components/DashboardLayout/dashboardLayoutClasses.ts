import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * Component name used as the utility-class prefix for dashboard layout slots.
 *
 * Example generated class: `ForestDashboardLayout-root`.
 */
export const dashboardLayoutName = "ForestDashboardLayout" as const;

/**
 * CSS utility-class contract for `DashboardLayout` slots and state modifiers.
 */
export interface DashboardLayoutClasses {
  /**
   * Root layout container class.
   */
  root: string;
  /**
   * The app header, the top app bar.
   */
  appHeader: string;
  /**
   * Toolbar class inside app bar.
   */
  toolbar: string;
  /**
   * Title container class.
   */
  titleArea: string;
  /**
   * Title anchor/link class.
   */
  titleLink: string;
  /**
   * Title logo wrapper class.
   */
  titleLogo: string;
  /**
   * Title text class.
   */
  titleText: string;
  /**
   * Right-side actions container class.
   */
  actions: string;
  /**
   * Navigation drawer class.
   */
  navigationDrawer: string;
  /**
   * Navigation `<nav>` container class.
   */
  navigationNav: string;
  /**
   * "Skip to content" link, shown when it has keyboard focus.
   */
  skipLink: string;
  /**
   * Holds the sidebar and the main content area, above a footer that spans
   * the layout.
   */
  body: string;
  /**
   * Main content area class.
   */
  main: string;
  /**
   * Scrolling wrapper around the children, inside the main content area.
   */
  content: string;
  /**
   * The app footer under the content, from `slots.appFooter`.
   */
  appFooter: string;
  /**
   * Root class while the sidebar runs up beside the app header, with
   * `appHeader="underlap"` on a tablet or desktop.
   */
  appHeaderUnderlap: string;
  /**
   * Root class while the sidebar runs down beside the app footer, with
   * `appFooter="underlap"` on a tablet or desktop.
   */
  appFooterUnderlap: string;
  /**
   * Root class with `appHeader="hidden"`.
   */
  appHeaderHidden: string;
  /**
   * Root class with `appFooter="hidden"`.
   */
  appFooterHidden: string;
  /**
   * Menu toggle button class.
   */
  menuButton: string;
  /**
   * The round menu toggle on the sidebar's edge, with the `"rail"` variant
   * on tablets and desktops. It also has the `menuButton` class.
   */
  railButton: string;
  /**
   * Root class with the `"standard"` variant.
   */
  variantStandard: string;
  /**
   * Root class with the `"rail"` variant.
   */
  variantRail: string;
  /**
   * Drawer open state class.
   */
  drawerOpen: string;
  /**
   * Drawer closed state class.
   */
  drawerClosed: string;
  /**
   * Desktop viewport modifier class.
   */
  viewportDesktop: string;
  /**
   * Tablet viewport modifier class.
   */
  viewportTablet: string;
  /**
   * Mobile viewport modifier class.
   */
  viewportMobile: string;
}

/**
 * Valid slot/state keys for dashboard layout utility classes.
 */
export type DashboardLayoutClassKey = keyof DashboardLayoutClasses;

/**
 * Returns a utility class name for a given dashboard-layout slot/state key.
 *
 * @param slot - Slot/state name (e.g. `"root"` or `"viewportDesktop"`).
 * @returns Fully qualified utility class name.
 */
export function getDashboardLayoutUtilityClass(slot: string): string {
  return generateUtilityClass(dashboardLayoutName, slot);
}

/**
 * Pre-generated utility class map for `DashboardLayout`.
 */
const dashboardLayoutClasses: DashboardLayoutClasses = generateUtilityClasses(
  dashboardLayoutName,
  [
    "root",
    "appHeader",
    "toolbar",
    "titleArea",
    "titleLink",
    "titleLogo",
    "titleText",
    "actions",
    "navigationDrawer",
    "navigationNav",
    "skipLink",
    "body",
    "main",
    "content",
    "appFooter",
    "appHeaderUnderlap",
    "appFooterUnderlap",
    "appHeaderHidden",
    "appFooterHidden",
    "menuButton",
    "railButton",
    "variantStandard",
    "variantRail",
    "drawerOpen",
    "drawerClosed",
    "viewportDesktop",
    "viewportTablet",
    "viewportMobile",
  ] satisfies DashboardLayoutClassKey[]
);

/**
 * Default exported utility classes for dashboard layout.
 */
export default dashboardLayoutClasses;
