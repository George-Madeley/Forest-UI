import {
  Navigation,
  NavigationItem,
  NavigationPageItem,
  NavigationSubheaderItem,
} from "../types/navigation";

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
 * @param item - The navigation item to check.
 * @returns `true` if the item is a {@link NavigationPageItem}.
 */
export const isPageItem = (item: NavigationItem): item is NavigationPageItem =>
  getItemKind(item) === "page";

/**
 * Gets the display title of a navigation item.
 *
 * @param item - A page or subheader item.
 * @returns The item's title. Page items fall back to their `href`.
 */
export const getItemTitle = (
  item: NavigationPageItem | NavigationSubheaderItem
) => {
  return isPageItem(item) ? (item.title ?? item.href) : item.title;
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
  return item.href;
}

/**
 * Matches a pathname against a navigation tree and returns the active page item.
 *
 * Matching order per page item:
 * 1. `match` strategy, when provided:
 *    - `"exact"`: pathname must equal `href`
 *    - `"prefix"`: pathname must start with `href`
 *    - `RegExp`: regexp test against pathname
 *    - `(pathname) => boolean`: custom predicate
 * 2. Exact `href` equality
 *
 * Traverses nested children breadth-first and returns the first match found.
 *
 * @typeParam TRoute - String union of allowed routes used in navigation.
 * @param navigation - Navigation tree to search.
 * @param path - Current pathname to match.
 * @returns The matched navigation page item, or `null` if none matches.
 */
export function matchPath<TRoute extends string>(
  navigation: Navigation<TRoute>,
  path: string
): NavigationPageItem<TRoute> | null {
  const stack: NavigationItem<TRoute>[] = [...navigation];

  while (stack.length) {
    const item = stack.shift()!;
    if (!isPageItem(item)) continue;

    // New matcher API
    if (item.match) {
      if (item.match === "exact" && item.href === path) return item;
      if (item.match === "prefix" && path.startsWith(item.href)) return item;
      if (item.match instanceof RegExp && item.match.test(path)) return item;
      if (typeof item.match === "function" && item.match(path)) return item;
    }

    // Default fallback behaviour
    if (item.href === path) return item;

    if (item.children) stack.push(...item.children);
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
 * @returns `true` if a descendant page item's `href` equals `activePagePath`.
 */
export function hasSelectedNavigationChildren<TRoute extends string>(
  item: NavigationPageItem<TRoute>,
  activePagePath: string | undefined
): boolean {
  if (!item.children || !activePagePath) return false;

  return item.children.some((nestedItem) => {
    if (!isPageItem(nestedItem)) return false;
    if (nestedItem.children) {
      return hasSelectedNavigationChildren(nestedItem, activePagePath);
    }
    return nestedItem.href === activePagePath;
  });
}
