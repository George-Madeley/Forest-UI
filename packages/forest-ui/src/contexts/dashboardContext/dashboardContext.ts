"use client";

import { createContext } from "react";

/**
 * Presentation mode of the dashboard navigation drawer.
 *
 * - `"collapsed"` — the drawer is fully hidden (mobile/tablet closed state).
 * - `"mini"` — the drawer is shown as a narrow icon-only rail (desktop collapsed state).
 * - `"expanded"` — the drawer is fully open, showing icons and labels.
 */
export type DrawerState = "collapsed" | "mini" | "expanded";

/**
 * Responsive viewport bucket derived from the current theme breakpoints.
 *
 * - `"desktop"` — matches the `md` breakpoint and above.
 * - `"tablet"` — matches the `sm` breakpoint, below `md`.
 * - `"mobile"` — below the `sm` breakpoint.
 */
export type Viewport = "desktop" | "tablet" | "mobile";

/**
 * Visual style of the dashboard navigation. Both share sizes, spacing,
 * colours and headers.
 *
 * - `"standard"` — rounded items, with the menu button in the app header.
 * - `"rail"` — items run to the sidebar's edge, where a bar marks the
 *   selected one; the menu button is a round toggle on that edge, and the
 *   app header and footer have no border.
 */
export type DashboardVariant = "standard" | "rail";

/**
 * Where the mini rail shows each item's title.
 *
 * - `"below"` — under the item's icon.
 * - `"tooltip"` — in a tooltip on hover or focus; the title is visually
 *   hidden but stays the item's accessible name.
 */
export type DashboardMiniLabel = "below" | "tooltip";

/**
 * Shared dashboard layout state exposed to descendant components via
 * {@link dashboardContext}.
 *
 * @remarks
 * This context is provided by `DashboardLayout` and consumed by
 * `DashboardList`, `DashboardItem`, and any component using the
 * `useDashboard` hook. It centralizes drawer presentation state so nested
 * navigation components can adapt their rendering (e.g. mini-rail vs.
 * expanded layouts) without prop drilling.
 */
export interface DashboardContext {
  /**
   * Current presentation mode of the navigation drawer.
   */
  drawerState: DrawerState;
  /**
   * Responsive viewport bucket used to determine drawer behavior
   * (permanent vs. temporary, mini-collapse availability, etc.).
   */
  viewport: Viewport;
  /**
   * Whether the drawer is currently expanded/open.
   *
   * @remarks
   * Equivalent to `drawerState === "expanded"`.
   */
  drawerExpanded: boolean;
  /**
   * Whether the expand transition has fully completed.
   *
   * @remarks
   * Used to defer style changes (such as revealing text labels) until after
   * the expand animation finishes, avoiding visual jank during the
   * transition.
   */
  hasExpanded: boolean;
  /**
   * Whether the collapse transition has fully completed.
   *
   * @remarks
   * Used to defer style changes (such as hiding text labels) until after the
   * collapse animation finishes.
   */
  hasCollapsed: boolean;
  /**
   * Whether transition-driven style mixins should be applied.
   *
   * @remarks
   * Disabled in contexts where animating the drawer would be unnecessary or
   * visually incorrect, such as certain viewport/collapsibility
   * combinations.
   */
  hasTransitions: boolean;
  /**
   * Width, in pixels, of the drawer when in `"mini"` state.
   */
  drawerMiniWidth: number;
  /**
   * Width, in pixels, of the drawer when in `"expanded"` state.
   */
  drawerExpandedWidth: number;
  /**
   * Visual style of the navigation.
   *
   * @defaultValue "standard"
   */
  variant?: DashboardVariant;
  /**
   * Where the mini rail shows each item's title.
   *
   * @defaultValue "below"
   */
  miniLabel?: DashboardMiniLabel;
}

/**
 * React context providing the current {@link DashboardContext} value.
 *
 * @remarks
 * This context has no default value and must be provided by
 * `DashboardLayout`. Consumers should access it via the `useDashboard` hook,
 * which throws a descriptive error when used outside of a provider, rather
 * than consuming this context directly.
 */
const dashboardContext = createContext<DashboardContext | undefined>(undefined);

export default dashboardContext;
