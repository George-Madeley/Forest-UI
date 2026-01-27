import { Navigation, NavigationPageItem } from "@toolpad/core/AppProvider";

/**
 * Previous and next navigation items
 */
interface RouteNavigation {
  /**
   * Previous navigation item
   */
  prev?: NavigationPageItem;
  /**
   * Next navigation item
   */
  next?: NavigationPageItem;
}

/**
 * Map of routes to previous and next navigation items
 */
export type RouteNavigationMap = Record<string, RouteNavigation>;

/**
 * Takes in the toolpad/core navigation items and creates an object where each
 * key is a route and each value is the `NavigationPageItem` for the previous
 * and next route.
 * @param navigation - The toolpad/core navigation object
 * @returns The flattened objected with pointers to the previous and next routes
 */
function buildRouteNavigationMap(navigation: Navigation): RouteNavigationMap {
  const flatRoutes: NavigationPageItem[] = [];

  // Flatten the navigation structure to get all navigable items
  function flatten(items: Navigation, parentSegment = ""): void {
    for (const item of items) {
      // Skip dividers and headers - they're not navigable
      if (item.kind === "divider" || item.kind === "header") {
        continue;
      }

      // Build the full route path
      const fullSegment = `${parentSegment}/${item.segment}`;

      // Recursively process children if they exist
      if (item.children) {
        flatten(item.children, fullSegment);
      } else {
        // Add the current item with its full path
        flatRoutes.push({
          segment: fullSegment,
          title: item.title,
        });
      }
    }
  }

  flatten(navigation);

  // Build the navigation map
  const navigationMap: RouteNavigationMap = {};

  for (let i = 0; i < flatRoutes.length; i++) {
    const currentRoute = flatRoutes[i];

    navigationMap[currentRoute.segment ?? ""] = {
      ...(i > 0 && { prev: flatRoutes[i - 1] }),
      ...(i < flatRoutes.length - 1 && { next: flatRoutes[i + 1] }),
    };
  }

  return navigationMap;
}

export default buildRouteNavigationMap;
