import {
  LayoutNavigation,
  NavigationPageItem,
} from "@forest/ui/types/navigation";

/**
 * Previous and next navigation items
 */
interface RouteNavigation<TRoute extends string> {
  /**
   * Previous navigation item
   */
  prev?: NavigationPageItem<TRoute>;
  /**
   * Next navigation item
   */
  next?: NavigationPageItem<TRoute>;
}

/**
 * Map of routes to previous and next navigation items
 */
export type RouteNavigationMap<TRoute extends string> = Record<
  TRoute,
  RouteNavigation<TRoute>
>;

/**
 * Takes in the toolpad/core navigation items and creates an object where each
 * key is a route and each value is the `NavigationPageItem` for the previous
 * and next route.
 * @param navigation - The toolpad/core navigation object
 * @returns The flattened objected with pointers to the previous and next routes
 */
function buildRouteNavigationMap<TRoute extends string>(
  navigation: LayoutNavigation<TRoute>
): RouteNavigationMap<TRoute> {
  const flatRoutes: NavigationPageItem<TRoute>[] = [];

  // Flatten the navigation structure to get all navigable items
  function flatten(items: LayoutNavigation<TRoute>): void {
    for (const item of items) {
      // Skip dividers and headers - they're not navigable
      if (item.kind === "divider" || item.kind === "header") {
        continue;
      }

      // Recursively process children if they exist
      if (item.children) {
        flatten(item.children);
      } else {
        // Add the current item with its full path
        flatRoutes.push({
          href: item.href,
          title: item.title,
        } as NavigationPageItem<TRoute>);
      }
    }
  }

  flatten(navigation);

  return flatRoutes.reduce<RouteNavigationMap<TRoute>>(
    (
      acc: RouteNavigationMap<TRoute>,
      curr: NavigationPageItem<TRoute>,
      index
    ) => {
      return {
        ...acc,
        [curr.href]: {
          ...(index > 0 && { prev: flatRoutes[index - 1] }),
          ...(index < flatRoutes.length - 1 && { next: flatRoutes[index + 1] }),
        },
      };
    },
    {} as RouteNavigationMap<TRoute>
  );
}

export default buildRouteNavigationMap;
