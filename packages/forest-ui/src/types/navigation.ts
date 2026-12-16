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
 * - `"prefix"`: active when pathname equals `href` or is nested below it.
 * - `RegExp`: active when regex matches pathname.
 * - `function`: fully custom matcher.
 */
export type ActiveMatcher =
  | "exact"
  | "prefix"
  | RegExp
  | ((pathname: string) => boolean);

/**
 * Route segment syntaxes recognised as dynamic: `:id` (React Router/Remix),
 * `$id` (TanStack Router) and `[id]` (Next.js).
 */
export type DynamicSegment = `:${string}` | `$${string}` | `[${string}]`;

/**
 * Union of the `/`-separated segments of `THref`. Leading and trailing slashes
 * add `""` to the union, which {@link SegmentParamName} discards.
 *
 * @typeParam THref - Route literal to split.
 */
type RouteSegments<THref extends string> =
  THref extends `${infer Head}/${infer Rest}`
    ? Head | RouteSegments<Rest>
    : THref;

/**
 * Parameter name of a dynamic segment, or `never` for static segments, empty
 * names and `...` catch-alls.
 *
 * @typeParam TSegment - A single route segment.
 */
type SegmentParamName<TSegment extends string> = TSegment extends
  | `:${infer Name}`
  | `$${infer Name}`
  | `[${infer Name}]`
  ? Name extends "" | `...${string}`
    ? never
    : Name
  : never;

/**
 * Union of the parameter names of the dynamic segments in `THref`, without
 * their `:`, `$` or `[]` syntax.
 *
 * @example
 * ```ts
 * type A = RouteParamName<"/devices/:deviceId/logs/$logId">; // "deviceId" | "logId"
 * ```
 */
export type RouteParamName<THref extends string> = SegmentParamName<
  RouteSegments<THref>
>;

/**
 * Object mapping each dynamic segment name in `THref` to its pathname value.
 * Resolves to `Record<string, string>` when `THref` is not a literal type.
 *
 * @example
 * ```ts
 * type A = RouteParams<"/devices/:deviceId/logs/[logId]">;
 * // { deviceId: string; logId: string }
 * ```
 */
export type RouteParams<THref extends string = string> = string extends THref
  ? Record<string, string>
  : Record<RouteParamName<THref>, string>;

/**
 * Resolves to `true` when `THref` contains a {@link DynamicSegment}, and to
 * `boolean` when `THref` is not a literal type.
 *
 * @example
 * ```ts
 * type A = IsDynamicRoute<"/devices/:deviceId">; // true
 * type B = IsDynamicRoute<"/devices">; // false
 * ```
 */
export type IsDynamicRoute<THref extends string> = string extends THref
  ? boolean
  : [RouteParamName<THref>] extends [never]
    ? false
    : true;

/**
 * Computes a title from the values of a route's dynamic segments.
 *
 * @param params - Decoded pathname values keyed by segment name, e.g.
 * `{ deviceId: "42" }` for `href: "/devices/:deviceId"` and pathname
 * `"/devices/42"`.
 */
// Method syntax makes `params` bivariant, so typed items stay assignable to
// `NavigationPageItem<string>`, whose `params` is `Record<string, string>`.
export type NavigationTitleResolver<THref extends string = string> = {
  bivarianceHack(params: RouteParams<THref>): string;
}["bivarianceHack"];

/**
 * Title accepted by a page item. A {@link NavigationTitleResolver} is only
 * accepted when `THref` contains a {@link DynamicSegment}.
 */
export type NavigationTitle<THref extends string = string> =
  IsDynamicRoute<THref> extends false
    ? string
    : string | NavigationTitleResolver<THref>;

/**
 * Properties of a page item that depend on its own `href`.
 *
 * @typeParam THref - The item's route.
 */
export interface NavigationPageItemTarget<THref extends string = string> {
  /**
   * Target route/path for this navigation item.
   * This is expected to be an explicit route, not parent-relative.
   *
   * May contain {@link DynamicSegment}s (e.g. `"/devices/:deviceId"`), which
   * match any value in that position of the pathname. Dynamic items are not
   * rendered in the dashboard sidebar.
   */
  href: THref;
  /**
   * Human-readable label displayed for the item.
   *
   * When `href` contains a dynamic segment, this may be a function that
   * receives the pathname values of all its dynamic segments, keyed by name.
   *
   * @example
   * ```ts
   * {
   *   href: "/devices/:deviceId/logs/:logId",
   *   title: ({ deviceId, logId }) => `Log ${logId} of ${deviceId}`,
   * }
   * ```
   */
  title: NavigationTitle<THref>;
}

/**
 * A clickable page entry in the dashboard navigation tree.
 *
 * When `TRoute` is a literal union, each dynamic route gets its own item type,
 * so a function `title` is type-checked against its own `href`'s params. The
 * static routes share one item type, which keeps a union of many routes (such
 * as Next.js's typed `Route`) quick to check.
 *
 * @typeParam TRoute - String union of allowed application routes.
 */
export type NavigationPageItem<TRoute extends string = string> =
  | StaticPageItem<TRoute, StaticRoute<TRoute>>
  | DistributedPageItem<TRoute, Exclude<TRoute, StaticRoute<TRoute>>>;

/**
 * The routes in `TRoute` without a dynamic segment.
 *
 * @typeParam TRoute - String union of allowed application routes.
 */
type StaticRoute<TRoute extends string> = TRoute extends string
  ? IsDynamicRoute<TRoute> extends true
    ? never
    : TRoute
  : never;

/**
 * One page item type for all of `THref`, the static routes, whose `title` is
 * always a string; none when there are no static routes.
 *
 * @typeParam TRoute - String union of allowed application routes.
 * @typeParam THref - The static routes.
 */
type StaticPageItem<TRoute extends string, THref extends TRoute> = [
  THref,
] extends [never]
  ? never
  : NavigationPageItemBase<TRoute> & NavigationPageItemTarget<THref>;

/**
 * Distributes over `THref` so each route in the union gets its own page item
 * type, letting a function `title` be typed against the params of that route.
 *
 * @typeParam TRoute - String union of allowed application routes.
 * @typeParam THref - The route(s) this item may point to.
 */
type DistributedPageItem<
  TRoute extends string,
  THref extends TRoute,
> = THref extends string
  ? NavigationPageItemBase<TRoute> & NavigationPageItemTarget<THref>
  : never;

/**
 * Properties of a page item that are independent of its own `href`.
 *
 * @typeParam TRoute - String union of allowed application routes.
 */
export interface NavigationPageItemBase<TRoute extends string = string> {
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
  children?: LayoutNavigation<TRoute>;
  /**
   * If `true`, this group item is expanded when it first appears in the
   * navigation, including when it is added after the initial render (e.g.
   * from async data). A group the user collapses stays collapsed.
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
export type LayoutNavigation<TRoute extends string = string> =
  NavigationItem<TRoute>[];
