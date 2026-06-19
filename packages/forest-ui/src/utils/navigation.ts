import { pathToRegexp } from "path-to-regexp";

import {
  Navigation,
  NavigationItem,
  NavigationPageItem,
  NavigationSubheaderItem,
} from "../types/navigation";

export const getItemKind = (item: NavigationItem) => item.kind ?? "page";

export const isPageItem = (item: NavigationItem): item is NavigationPageItem =>
  getItemKind(item) === "page";

export const getItemTitle = (
  item: NavigationPageItem | NavigationSubheaderItem
) => {
  return isPageItem(item) ? (item.title ?? item.href) : item.title;
};

/**
 * Gets the path for a specific navigation page item.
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
 * 2. Legacy `pattern` fallback (if present on item via compatibility typing)
 * 3. Exact `href` equality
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

    // Optional backward-compat fallback for older `pattern`-based configs.
    // Remove this block if `pattern` no longer exists anywhere in your codebase.
    const legacyPattern = (
      item as NavigationPageItem<TRoute> & { pattern?: string }
    ).pattern;
    if (legacyPattern && pathToRegexp(legacyPattern).regexp.test(path))
      return item;

    // Default fallback behavior
    if (item.href === path) return item;

    if (item.children) stack.push(...item.children);
  }

  return null;
}

/**
 * Checks if a specific navigation page item has the active page as a child item.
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
