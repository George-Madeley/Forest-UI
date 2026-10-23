import { LayoutNavigation } from "@forest/ui/types/navigation";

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
  { kind: "header", title: "Forest UI" },
  {
    title: "Contents",
    href: "/docs/lib",
  },
  componentsNavItem,
  hooksNavItem,
  modulesNavItem,
  stylesNavItem,
  utilsNavItem,
  {
    kind: "divider",
  },
  { kind: "header", title: "API Reference" },
  ...apiCategories.map((category) =>
    isSingleModuleCategory(category)
      ? { title: category.title, href: category.href }
      : {
          title: category.title,
          href: category.href,
          children: category.modules.map((module) => ({
            title: module.title,
            href: module.href,
          })),
        }
  ),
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
  forestUiNavItem.slice(
    0,
    forestUiNavItem.findIndex(
      (item) => item.kind === "header" && item.title === "API Reference"
    )
  )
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
