import {
  LayoutNavigation,
  NavigationItem,
  NavigationPageItem,
} from "@forest/ui/types/navigation";
import { getItemTitle } from "@forest/ui/utils/navigation";

import { forestUiApiSymbols } from "~/gen/api/forestUiApiIndex";
import { DocsRoute } from "~/types/api";
import { apiCategories, isSingleModuleCategory } from "~/utils/api";
import { DocsSearchOption } from "~/utils/docsSearch";
import flattenNavigation from "~/utils/flattenNavigation";

import { installationNavItem } from "./getting-started/Installation/item";
import { overviewNavItem } from "./getting-started/Overview/item";
import { usageNavItem } from "./getting-started/Usage/item";
import { componentsNavItem } from "./lib/components/item";
import { hooksNavItem } from "./lib/hooks/item";
import { modulesNavItem } from "./lib/modules/item";
import { stylesNavItem } from "./lib/styles/item";
import { utilsNavItem } from "./lib/utils/item";

const API_NAV_ID = "api";

function toHeaderSection(
  navItem: NavigationPageItem<DocsRoute>
): LayoutNavigation<DocsRoute> {
  return [
    { kind: "divider" },
    { kind: "header", title: getItemTitle(navItem) },
    ...(navItem.children ?? []),
  ];
}

export const forestUiNavItem: LayoutNavigation<DocsRoute> = [
  {
    kind: "header",
    title: "Getting Started",
  },
  overviewNavItem,
  installationNavItem,
  usageNavItem,
  {
    kind: "divider",
  },
  {
    id: "forest-ui",
    title: "Forest UI",
    href: "/docs/lib",
    children: [
      { title: "Contents", href: "/docs/lib" },
      ...[
        componentsNavItem,
        hooksNavItem,
        modulesNavItem,
        stylesNavItem,
        utilsNavItem,
      ].flatMap(toHeaderSection),
    ],
  },
  {
    id: API_NAV_ID,
    title: "API",
    href: apiCategories[0].href,
    children: apiCategories.flatMap<NavigationItem<DocsRoute>>((category) =>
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
  },
];

export const flatForestUiNavItem = flattenNavigation(forestUiNavItem);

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

const pageSearchOptions = buildPageSearchOptions(
  forestUiNavItem.filter((item) => !("id" in item && item.id === API_NAV_ID))
);
export const pageTitles = new Map<string, string>(
  pageSearchOptions.map((option) => [option.href, option.title])
);

export const forestUiSearchOptions: DocsSearchOption[] = [
  ...pageSearchOptions,
  ...forestUiApiSymbols.map((symbol) => ({
    title: symbol.name,
    href: symbol.href,
    kind: symbol.kind,
    context: symbol.module,
  })),
];
