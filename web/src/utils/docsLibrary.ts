import {
  LayoutNavigation,
  NavigationItem,
  NavigationPageItem,
} from "@forest/ui/types/navigation";
import { getItemTitle } from "@forest/ui/utils/navigation";
import type { Metadata } from "next";
import { ComponentType, createElement } from "react";

import { docsLibraries, DocsLibraryId } from "~/constants/libraries";
import { DocsRoute } from "~/types/api";
import { NavigationItemExt } from "~/types/global";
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
    const { description } = item as NavigationItemExt<DocsRoute>;
    return [
      {
        title: item.title,
        href: item.href,
        kind: "page",
        context: section,
        ...(typeof description === "string" && { description }),
      },
    ];
  });
}

/**
 * A navigation tree without the items' illustrations. They're components, which
 * can't be passed from the server to the sidebar, and only contents cards use
 * them.
 *
 * @param navigation - The navigation tree.
 * @returns The same tree, without illustrations.
 */
function withoutIllustrations(
  navigation: LayoutNavigation<DocsRoute>
): LayoutNavigation<DocsRoute> {
  return navigation.map((item) => {
    if (item.kind === "header" || item.kind === "divider") return item;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { illustration, ...rest } = item as NavigationItemExt<DocsRoute>;
    return rest.children
      ? { ...rest, children: withoutIllustrations(rest.children) }
      : rest;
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
  const sidebarPages = withoutIllustrations(pages);
  const navigation: LayoutNavigation<DocsRoute> = apiLibrary
    ? [...sidebarPages, { kind: "divider" }, apiNavItem(apiLibrary)]
    : sidebarPages;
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

/**
 * A docs page that renders its MDX content. Next needs a page's `metadata` and
 * default export written out in its own file, so this saves only the body.
 *
 * @param Content - The page's compiled `content.mdx`.
 * @returns The page component.
 */
export function docsPage(Content: ComponentType) {
  return function Page() {
    return createElement(Content);
  };
}

/**
 * Metadata of a docs page, from its navigation item.
 *
 * @param item - The page's navigation item.
 * @returns The page's title and description, when they are plain text.
 */
export function pageMetadata(item: NavigationItemExt<string>): Metadata {
  return {
    title: typeof item.title === "string" ? item.title : undefined,
    description:
      typeof item.description === "string" ? item.description : undefined,
  };
}

/**
 * Metadata of a library's docs dashboard. Page titles are suffixed with the
 * library's name.
 *
 * @param id - The library.
 * @returns The library's title template and description.
 */
export function libraryMetadata(id: DocsLibraryId): Metadata {
  /** The library. */
  const library = docsLibraries.find((library) => library.id === id)!;
  return {
    title: { default: library.title, template: `%s | ${library.title}` },
    description: library.description,
  };
}

/**
 * Metadata of an API reference page.
 *
 * @param library - The library.
 * @param slug - Category or module path, split on `/`.
 * @returns The page's title and description.
 */
export function apiMetadata(library: ApiLibraryId, slug: string[]): Metadata {
  /** Category or module path. */
  const path = slug.join("/");
  /** The module or category at the path. */
  const page =
    apiModules[library].find((module) => module.path === path) ??
    apiCategories[library].find((category) => category.path === path);
  /** Name of the module or category. */
  const title = page?.title ?? path;
  return {
    title: `${title} API`,
    description: `API reference for ${title}.`,
  };
}
