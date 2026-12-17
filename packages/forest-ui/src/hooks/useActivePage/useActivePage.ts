"use client";

import { useContext, useMemo } from "react";

import routerContext from "../../contexts/routerContext";
import { LayoutNavigation, NavigationPageItem } from "../../types/navigation";
import {
  getItemPath,
  getItemTitle,
  isPageItem,
  matchPath,
} from "../../utils/navigation";

/**
 * Represents the currently active navigation page and its location within the
 * navigation tree.
 *
 * @typeParam TRoute - String union of allowed application routes.
 */
export interface ActivePage<TRoute extends string = string> {
  /**
   * Human-readable title of the active page, with function titles resolved
   * against the current pathname.
   */
  title: string;

  /**
   * Route of the active page as declared in the navigation, including any
   * dynamic segments, e.g. `/devices/:deviceId`. Use
   * `resolveRoute(href, pathname)` for the concrete path.
   */
  href: TRoute;

  /**
   * Navigation page items from the root item to the active page.
   *
   * The active page is the final item in the array; if it can't be found
   * again in the tree, the array holds only the active page. Items are
   * unresolved: use `getItemTitle` and `resolveRoute` with the current pathname
   * to display dynamic items.
   */
  breadcrumbs: NavigationPageItem<TRoute>[];
}

/**
 * Finds the navigation chain containing a target page item.
 *
 * The returned chain contains each page item from the navigation root to the
 * target item. Subheaders and dividers are ignored.
 *
 * @typeParam TRoute - String union of allowed application routes.
 * @param navigation - Navigation tree to search.
 * @param target - Page item whose ancestor chain should be returned.
 * @returns The page-item chain from the root to the target, or `null` when the
 * target cannot be found in the navigation tree.
 */
function findItemChain<TRoute extends string>(
  navigation: LayoutNavigation<TRoute>,
  target: NavigationPageItem<TRoute>
): NavigationPageItem<TRoute>[] | null {
  /**
   * Recursively searches a navigation branch while accumulating its ancestor
   * page items.
   *
   * @param items - Navigation items in the current branch.
   * @param acc - Page items encountered from the navigation root to the
   * current branch.
   * @returns The chain to the target item, or `null` if the target is not in
   * the current branch.
   */
  const dfs = (
    items: LayoutNavigation<TRoute>,
    acc: NavigationPageItem<TRoute>[]
  ): NavigationPageItem<TRoute>[] | null => {
    for (const item of items) {
      /**
       * Non-page navigation items do not participate in breadcrumb chains.
       */
      if (!isPageItem(item)) continue;

      /**
       * Chain containing the current page item.
       */
      const next = [...acc, item];

      /**
       * Return the chain when the target page item is reached.
       */
      if (item === target) return next;

      /**
       * Continue searching nested page items, when present.
       */
      if (item.children) {
        /** Chain to the target within this item's descendants, or `null`. */
        const found = dfs(item.children, next);
        if (found) return found;
      }
    }

    return null;
  };

  return dfs(navigation, []);
}

/**
 * Returns information about the navigation page that matches the current
 * router pathname.
 *
 * The hook matches the current pathname against the supplied navigation tree.
 * When a matching page is found, it returns the page title, route, and
 * breadcrumb chain. If no page matches, it returns `null`.
 *
 * @typeParam TRoute - String union of allowed application routes.
 * @param navigation - Navigation tree used to determine the active page.
 * @returns The active page information, or `null` when no navigation item
 * matches the current pathname.
 *
 * @example
 * ```tsx
 * const activePage = useActivePage(navigation);
 *
 * return <h1>{activePage?.title}</h1>;
 * ```
 */
export default function useActivePage<TRoute extends string = string>(
  navigation: LayoutNavigation<TRoute>
): ActivePage<TRoute> | null {
  /**
   * Current URL pathname used to find the active navigation page.
   *
   * Falls back to `/` when there is no router or it provides no pathname.
   */
  const pathname = (useContext(routerContext)?.pathname ?? "/") as string;

  return useMemo<ActivePage<TRoute> | null>(() => {
    /**
     * Navigation page matching the current pathname.
     */
    const activeItem = matchPath(navigation, pathname);
    if (!activeItem) return null;

    /**
     * Breadcrumb chain from the navigation root to the active page.
     *
     * The fallback ensures that a matched page is always represented even if
     * it cannot be located again in the navigation tree.
     */
    const breadcrumbs = findItemChain(navigation, activeItem) ?? [activeItem];

    return {
      title: getItemTitle(activeItem, pathname),
      href: getItemPath(activeItem),
      breadcrumbs,
    };
  }, [navigation, pathname]);
}
