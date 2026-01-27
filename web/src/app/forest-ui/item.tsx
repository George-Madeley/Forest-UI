import { Navigation } from "@toolpad/core/AppProvider";
import { componentsNavItem } from "./lib/components/item";
import { hooksNavItem } from "./lib/hooks/item";
import { modulesNavItem } from "./lib/modules/item";
import { stylesNavItem } from "./lib/styles/item";
import { utilsNavItem } from "./lib/utils/item";
import { overviewNavItem } from "./getting-started/Overview/item";
import { installationNavItem } from "./getting-started/Installation/item";
import { usageNavItem } from "./getting-started/Usage/item";
import flattenNavigation from "~/utils/flattenNavigation";

export const forestUiNavItem: Navigation = [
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
  componentsNavItem,
  hooksNavItem,
  modulesNavItem,
  stylesNavItem,
  utilsNavItem,
];

export const flatForestUiNavItem = flattenNavigation(forestUiNavItem);
