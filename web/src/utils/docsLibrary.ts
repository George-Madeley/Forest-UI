import {
  LayoutNavigation,
  NavigationItem,
  NavigationPageItem,
} from "@forest/ui/types/navigation";
import { getItemTitle } from "@forest/ui/utils/navigation";

import { DocsRoute } from "~/types/api";
import {
  apiCategories,
  ApiLibraryId,
  apiModules,
  isSingleModuleCategory,
} from "~/utils/api";
import { DocsSearchOption } from "~/utils/docsSearch";
import flattenNavigation, {
  RouteNavigationMap,
} from "~/utils/flattenNavigation";

/**
 * Everything a library's docs dashboard needs.
 */
export interface DocsLibraryNavigation {
  /**
   * Sidebar navigation.
   */
  navigation: LayoutNavigation<DocsRoute>;
  /**
   * Previous and next page of each route.
   */
  flatNavigation: RouteNavigationMap<DocsRoute>;
  /**
   * Pages and API exports offered by the search box.
   */
  searchOptions: DocsSearchOption[];
  /**
   * Title of each page, by route.
   */
  pageTitles: Map<string, string>;
}

/** Id of the API group in a library's navigation. */
const API_NAV_ID = "api";

/**
 * Turns a section's navigation item into a header followed by its pages.
 *
 * @param navItem - The section's navigation item.
 * @returns A divider, the section header, and its pages.
 */
export function toHeaderSection(
  navItem: NavigationPageItem<DocsRoute>
): LayoutNavigation<DocsRoute> {
  return [
    { kind: "header", title: getItemTitle(navItem) },
    ...(navItem.children ?? []),
  ];
}

/**
 * Builds the collapsible "API" group listing a library's API pages.
 *
 * @param library - The library.
 * @returns The API navigation group.
 */
function apiNavItem(library: ApiLibraryId): NavigationItem<DocsRoute> {
  return {
    id: API_NAV_ID,
    title: "API",
    href: apiCategories[library][0].href,
    children: apiCategories[library].flatMap<NavigationItem<DocsRoute>>(
      (category) =>
        isSingleModuleCategory(category)
          ? [{ title: category.title, href: category.href }]
          : [
              { kind: "header", title: category.title },
              ...category.modules.map((module) => ({
                title: module.title,
                href: module.href,
              })),
            ]
    ),
  };
}

/**
 * Lists every page of a navigation tree as search options.
 *
 * @param navigation - The navigation tree.
 * @param section - Title of the enclosing section.
 * @returns One option per page.
 */
function buildPageSearchOptions(
  navigation: LayoutNavigation<DocsRoute>,
  section = ""
): DocsSearchOption[] {
  return navigation.flatMap((item) => {
    if (item.kind === "header") {
      section = item.title;
      return [];
    }
    if (item.kind === "divider") return [];
    if (item.children?.length)
      return buildPageSearchOptions(item.children, item.title ?? section);
    if (typeof item.title !== "string") return [];
    return [
      { title: item.title, href: item.href, kind: "page", context: section },
    ];
  });
}

/**
 * Builds a library's docs navigation and search.
 *
 * @param pages - The library's guide pages.
 * @param apiLibrary - The library whose generated API reference to include.
 * @returns The library's navigation, search options, and page titles.
 */
export function createDocsLibrary(
  pages: LayoutNavigation<DocsRoute>,
  apiLibrary?: ApiLibraryId
): DocsLibraryNavigation {
  const navigation: LayoutNavigation<DocsRoute> = apiLibrary
    ? [...pages, { kind: "divider" }, apiNavItem(apiLibrary)]
    : pages;
  const pageSearchOptions = buildPageSearchOptions(pages);

  return {
    navigation,
    flatNavigation: flattenNavigation(navigation),
    searchOptions: [
      ...pageSearchOptions,
      ...(apiLibrary ? apiModules[apiLibrary] : []).flatMap((module) =>
        module.symbols.map((symbol) => ({
          title: symbol.name,
          href: symbol.href,
          kind: symbol.kind,
          context: symbol.module,
        }))
      ),
    ],
    pageTitles: new Map(
      pageSearchOptions.map((option) => [option.href, option.title])
    ),
  };
}
