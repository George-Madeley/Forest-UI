import {
  LayoutNavigation,
  NavigationItem,
  NavigationPageItem,
  NavigationSubheaderItem,
  RouteParams,
} from "../../types/navigation";

/** Matches a whole `:param`, `$param` or `[param]` segment. `[...slug]` catch-alls are excluded. */
const DYNAMIC_SEGMENT_REGEX = /^(?::.+|\$.+|\[[^\].]+\])$/;

/**
 * Splits a path into its segments, dropping empty ones from leading, trailing
 * or repeated slashes.
 *
 * @param path - Path to split.
 * @returns The non-empty segments.
 */
const toSegments = (path: string) => path.split("/").filter(Boolean);

/**
 * Checks whether a single route segment is dynamic.
 *
 * @param segment - A route segment without slashes.
 * @returns `true` for `:id`, `$id` and `[id]` segments.
 */
export const isDynamicSegment = (segment: string) =>
  DYNAMIC_SEGMENT_REGEX.test(segment);

/**
 * Checks whether a route contains a dynamic segment.
 *
 * @param href - Route to inspect.
 * @returns `true` when any segment is a dynamic segment.
 *
 * @example
 * ```ts
 * isDynamicRoute("/devices/:deviceId"); // true
 * isDynamicRoute("/devices"); // false
 * ```
 */
export const isDynamicRoute = (href: string) =>
  toSegments(href).some(isDynamicSegment);

/**
 * Matches a pathname against a route segment by segment.
 *
 * @param href - Route, optionally containing dynamic segments.
 * @param pathname - Pathname to match.
 * @param prefix - When `true`, `pathname` may have more segments than `href`.
 * @returns The pathname segments covered by `href`, or `null` on mismatch.
 */
function matchSegments(
  href: string,
  pathname: string,
  prefix: boolean
): string[] | null {
  /** Segments of the route pattern. */
  const pattern = toSegments(href);
  /** Segments of the pathname being matched. */
  const actual = toSegments(pathname);

  if (actual.length < pattern.length) return null;
  if (!prefix && actual.length !== pattern.length) return null;

  /** Whether every pattern segment is dynamic or equals its pathname counterpart. */
  const matches = pattern.every(
    (segment, i) => isDynamicSegment(segment) || segment === actual[i]
  );

  return matches ? actual.slice(0, pattern.length) : null;
}

/**
 * Checks whether a pathname matches a route.
 *
 * Static routes are compared by string equality. With `prefix`, they also
 * match pathnames nested below them, so `/devices` matches `/devices/42` but
 * not `/devices-old`. Dynamic routes are compared segment by segment.
 *
 * @param href - Route, optionally containing dynamic segments.
 * @param pathname - Pathname to match.
 * @param prefix - Also match pathnames nested below `href`.
 * @returns `true` when `pathname` matches `href`.
 */
export function matchesRoute(href: string, pathname: string, prefix = false) {
  if (!isDynamicRoute(href)) {
    if (pathname === href || !prefix) return pathname === href;
    return pathname.startsWith(href.endsWith("/") ? href : `${href}/`);
  }
  return matchSegments(href, pathname, prefix) !== null;
}

/**
 * Strips the dynamic syntax from a segment.
 *
 * @param segment - A dynamic segment.
 * @returns The parameter name, e.g. `id` for `:id`, `$id` or `[id]`.
 */
const getParamName = (segment: string) =>
  segment.startsWith("[") ? segment.slice(1, -1) : segment.slice(1);

/**
 * URI-decodes a pathname segment.
 *
 * @param segment - Raw pathname segment.
 * @returns The decoded segment, or the raw one when it is malformed.
 */
const decodeSegment = (segment: string) => {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
};

/**
 * Gets the pathname values of a route's dynamic segments, keyed by segment
 * name without its `:`, `$` or `[]` syntax.
 *
 * `pathname` may be nested below `href`, so a parent item can resolve its
 * params while a child page is active.
 *
 * @typeParam THref - Route containing dynamic segments.
 * @param href - Route containing dynamic segments.
 * @param pathname - Current pathname.
 * @returns The decoded values, or `undefined` when `href` does not match
 * `pathname`.
 *
 * @example
 * ```ts
 * getRouteParams("/devices/:deviceId/logs/$logId", "/devices/42/logs/7");
 * // { deviceId: "42", logId: "7" }
 * ```
 */
export function getRouteParams<THref extends string>(
  href: THref,
  pathname: string
): RouteParams<THref> | undefined {
  /** Pathname segments covered by `href`, aligned by index with its segments. */
  const values = matchSegments(href, pathname, true);
  if (!values) return undefined;

  /** Decoded param values keyed by param name. */
  const params: Record<string, string> = {};
  toSegments(href).forEach((segment, i) => {
    if (isDynamicSegment(segment)) {
      params[getParamName(segment)] = decodeSegment(values[i]);
    }
  });

  return params as RouteParams<THref>;
}

/**
 * Replaces the dynamic segments of a route with their values from a pathname.
 *
 * @param href - Route, optionally containing dynamic segments.
 * @param pathname - Current pathname, equal to or nested below `href`.
 * @returns The resolved path, or `href` unchanged when it is static or does
 * not match `pathname`.
 *
 * @example
 * ```ts
 * resolveRoute("/devices/:deviceId", "/devices/42/logs"); // "/devices/42"
 * ```
 */
export function resolveRoute(href: string, pathname: string): string {
  if (!isDynamicRoute(href)) return href;

  /** Pathname segments covered by `href`, including the concrete param values. */
  const segments = matchSegments(href, pathname, true);
  return segments ? `/${segments.join("/")}` : href;
}

/**
 * Gets the kind of a navigation item.
 *
 * @param item - The navigation item to inspect.
 * @returns The item's `kind`, defaulting to `"page"` when not set.
 */
export const getItemKind = (item: NavigationItem) => item.kind ?? "page";

/**
 * Type guard that checks whether a navigation item is a page item.
 *
 * @typeParam TRoute - String union of allowed routes.
 * @param item - The navigation item to check.
 * @returns `true` if the item is a {@link NavigationPageItem}.
 */
export const isPageItem = <TRoute extends string = string>(
  item: NavigationItem<TRoute>
): item is NavigationPageItem<TRoute> => getItemKind(item) === "page";

/**
 * Gets the display title of a navigation item.
 *
 * @param item - A page or subheader item.
 * @param pathname - Current pathname, used to resolve function titles of
 * dynamic page items.
 * @returns The item's title. Page items fall back to their `href` when no
 * title can be resolved.
 */
export const getItemTitle = (
  item: NavigationPageItem | NavigationSubheaderItem,
  pathname?: string
): string => {
  if (!isPageItem(item)) return item.title;
  if (typeof item.title !== "function") return item.title ?? item.href;

  /** Params for the title callback; `undefined` without a matching pathname. */
  const params =
    pathname === undefined ? undefined : getRouteParams(item.href, pathname);
  return params ? item.title(params) : item.href;
};

/**
 * Gets the path for a specific navigation page item.
 *
 * @typeParam TRoute - String union of allowed routes.
 * @param item - The navigation page item.
 * @returns The item's `href`.
 */
export function getItemPath<TRoute extends string>(
  item: NavigationPageItem<TRoute>
): TRoute {
  return item.href as TRoute;
}

/**
 * Checks whether a page item is active for a pathname using its `match`
 * strategy, which defaults to `"exact"`.
 *
 * - `"exact"`: pathname must match `href`
 * - `"prefix"`: pathname must match `href` or be nested below it
 * - `RegExp`: regexp test against pathname
 * - `(pathname) => boolean`: custom predicate
 *
 * Dynamic segments in `href` are honoured by `"exact"` and `"prefix"`.
 *
 * @param item - The navigation page item.
 * @param pathname - Current pathname.
 * @returns `true` when the item is active.
 */
export function isItemActive(
  item: NavigationPageItem,
  pathname: string
): boolean {
  /** Matching strategy and route of the item. */
  const { match = "exact", href } = item;

  if (match === "exact") return matchesRoute(href, pathname);
  if (match === "prefix") return matchesRoute(href, pathname, true);
  if (match instanceof RegExp) return match.test(pathname);
  return match(pathname);
}

/**
 * Matches a pathname against a navigation tree and returns the active page item.
 *
 * An item matches when {@link isItemActive} passes or, as a fallback, when
 * its `href` exactly matches the pathname.
 *
 * Traverses nested children breadth-first, so a match at a shallower level
 * wins. Within a level, the match with the fewest dynamic segments wins, so
 * `/devices/settings` beats `/devices/:id`; ties go to the first declared.
 *
 * @typeParam TRoute - String union of allowed routes used in navigation.
 * @param navigation - Navigation tree to search.
 * @param path - Current pathname to match.
 * @returns The matched navigation page item, or `null` if none matches.
 */
export function matchPath<TRoute extends string>(
  navigation: LayoutNavigation<TRoute>,
  path: string
): NavigationPageItem<TRoute> | null {
  /** Items of the level being searched. */
  let level: NavigationItem<TRoute>[] = [...navigation];

  while (level.length) {
    /** Best match of this level so far. */
    let best: NavigationPageItem<TRoute> | null = null;
    /** Number of dynamic segments in `best`'s `href`. */
    let bestScore = Infinity;
    /** Items of the next level. */
    const next: NavigationItem<TRoute>[] = [];

    for (const item of level) {
      if (!isPageItem(item)) continue;
      if (item.children) next.push(...item.children);
      if (!isItemActive(item, path) && !matchesRoute(item.href, path)) continue;

      /** Number of dynamic segments in the item's `href`. */
      const score = toSegments(item.href).filter(isDynamicSegment).length;
      if (score < bestScore) {
        best = item;
        bestScore = score;
      }
    }

    if (best) return best;
    level = next;
  }

  return null;
}

/**
 * Checks if a specific navigation page item has the active page as a
 * descendant.
 *
 * @typeParam TRoute - String union of allowed routes.
 * @param item - The navigation page item whose children are searched.
 * @param activePagePath - The currently active path.
 * @returns `true` if a descendant page item's `href` matches `activePagePath`,
 * including its dynamic segments.
 */
export function hasSelectedNavigationChildren<TRoute extends string>(
  item: NavigationPageItem<TRoute>,
  activePagePath: string | undefined
): boolean {
  if (!item.children || !activePagePath) return false;

  return item.children.some((nestedItem) => {
    if (!isPageItem(nestedItem)) return false;
    return (
      matchesRoute(nestedItem.href, activePagePath) ||
      hasSelectedNavigationChildren(nestedItem, activePagePath)
    );
  });
}

/**
 * Recursively removes page items that fail a predicate from a navigation tree.
 * Parents left without children become leaf items. Subheaders and dividers
 * are kept.
 *
 * @typeParam TRoute - String union of allowed routes.
 * @param navigation - Navigation tree to filter.
 * @param predicate - Returns `true` for page items to keep.
 * @returns The filtered navigation tree.
 *
 * @example
 * ```ts
 * filterNavigation(navigation, (item) => !isDynamicRoute(item.href));
 * ```
 */
export function filterNavigation<TRoute extends string>(
  navigation: LayoutNavigation<TRoute>,
  predicate: (item: NavigationPageItem<TRoute>) => boolean
): LayoutNavigation<TRoute> {
  return navigation.flatMap<NavigationItem<TRoute>>((item) => {
    if (!isPageItem(item)) return [item];
    if (!predicate(item)) return [];
    if (!item.children) return [item];

    /** Filtered children; an empty result turns the item into a leaf. */
    const children = filterNavigation(item.children, predicate);
    return [{ ...item, children: children.length ? children : undefined }];
  });
}
