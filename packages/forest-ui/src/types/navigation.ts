import { ReactNode } from "react";

/**
 * Runtime context passed to `hidden` and `disabled` evaluators of a page item.
 */
export interface NavigationPageItemVisibility {
  /**
   * Current URL pathname used to compute visibility/availability.
   *
   * @example "/settings/team"
   */
  pathname: string;
}

/**
 * Defines how a page item should be considered active for the current pathname.
 *
 * - `"exact"`: active when pathname equals `href`.
 * - `"prefix"`: active when pathname starts with `href`.
 * - `RegExp`: active when regex matches pathname.
 * - `function`: fully custom matcher.
 */
export type ActiveMatcher =
  | "exact"
  | "prefix"
  | RegExp
  | ((pathname: string) => boolean);

/**
 * A clickable page entry in the dashboard navigation tree.
 *
 * @typeParam TRoute - String union of allowed application routes.
 */
export interface NavigationPageItem<TRoute extends string = string> {
  /**
   * Stable unique identifier for this navigation item.
   */
  id?: string;
  /**
   * Optional trailing UI rendered at the end of the item row.
   * Commonly used for chips, counters, or status indicators.
   */
  action?: ReactNode;
  /**
   * Optional badge content shown alongside the item label or icon.
   */
  badge?: ReactNode;
  /**
   * Optional nested navigation items rendered as children of this page item.
   */
  children?: Navigation<TRoute>;
  /**
   * If `true`, this group item is expanded by default on initial render.
   * Ignored for leaf items (items without `children`).
   *
   * @defaultValue false
   */
  defaultExpanded?: boolean;
  /**
   * Controls whether the item is disabled.
   *
   * - `true`: disabled.
   * - `false`: enabled.
   * - `string`: disabled, with reason/message (consumer-defined usage).
   * - `function`: evaluated at runtime using visibility context.
   */
  disabled?:
    | boolean
    | string
    | ((ctx: NavigationPageItemVisibility) => boolean | string);
  /**
   * Marks this item as an external link.
   * Consumers may use this to force anchor rendering or add external-link affordances.
   *
   * @defaultValue false
   */
  external?: boolean;
  /**
   * Controls whether the item should be hidden.
   *
   * - `true`: hidden.
   * - `false`: visible.
   * - `function`: evaluated at runtime using visibility context.
   */
  hidden?: boolean | ((ctx: NavigationPageItemVisibility) => boolean);
  /**
   * Target route/path for this navigation item.
   * This is expected to be an explicit route, not parent-relative.
   */
  href: TRoute;
  /**
   * Optional icon displayed for the page item.
   */
  icon?: ReactNode;
  /**
   * Discriminator for page items.
   * Optional for convenience; when omitted this item is still treated as a page item.
   *
   * @defaultValue "page" (implicit)
   */
  kind?: "page";
  /**
   * Controls active-state matching behavior for this item.
   * If omitted, consumers typically default to exact `href` matching.
   */
  match?: ActiveMatcher;
  /**
   * `rel` attribute forwarded when rendered as an anchor element.
   *
   * @example "noopener noreferrer"
   */
  rel?: string;
  /**
   * `target` attribute forwarded when rendered as an anchor element.
   *
   * @defaultValue "_self"
   */
  target?: "_self" | "_blank";
  /**
   * Human-readable label displayed for the item.
   */
  title: string;
}

/**
 * A non-clickable section header within a navigation list.
 */
export interface NavigationSubheaderItem {
  /**
   * Discriminator for subheader items.
   */
  kind: "header";
  /**
   * Header text displayed above a group of navigation items.
   */
  title: string;
}

/**
 * A visual separator between navigation groups.
 */
export interface NavigationDividerItem {
  /**
   * Discriminator for divider items.
   */
  kind: "divider";
}

/**
 * Any supported navigation item variant.
 *
 * @typeParam TRoute - String union of allowed application routes.
 */
export type NavigationItem<TRoute extends string = string> =
  | NavigationPageItem<TRoute>
  | NavigationSubheaderItem
  | NavigationDividerItem;

/**
 * Ordered collection of navigation items used by the dashboard sidebar/menu.
 *
 * @typeParam TRoute - String union of allowed application routes.
 */
export type Navigation<TRoute extends string = string> =
  NavigationItem<TRoute>[];
