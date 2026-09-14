import { Navigation } from "@forest/ui/types/navigation";

import {
  gm01601NavItem,
  gm01602NavItem,
  gm01603NavItem,
  gm01604NavItem,
  gm01611NavItem,
  gm01612NavItem,
  gm01613NavItem,
  gm01614NavItem,
  gm01615NavItem,
  gm01616NavItem,
  gm01621NavItem,
  gm01622NavItem,
  gm01623NavItem,
  gm01624NavItem,
  gm01631NavItem,
  gm01651NavItem,
  gm01701NavItem,
} from "~/gen/learn";
import flattenNavigation from "~/utils/flattenNavigation";

import { licensesNavItem } from "./getting-started/licenses/item";
import { overviewNavItem } from "./getting-started/overview/item";

export const learnNavItem: Navigation<string> = [
  {
    kind: "header",
    title: "Getting Started",
  },
  overviewNavItem,
  licensesNavItem,
  {
    kind: "divider",
  },
  { kind: "header", title: "Frontend" },
  gm01601NavItem,
  gm01602NavItem,
  gm01603NavItem,
  gm01604NavItem,
  gm01611NavItem,
  gm01612NavItem,
  gm01613NavItem,
  gm01614NavItem,
  gm01615NavItem,
  gm01616NavItem,
  {
    kind: "header",
    title: "Backend",
  },
  gm01621NavItem,
  gm01622NavItem,
  gm01623NavItem,
  gm01624NavItem,
  gm01631NavItem,
  gm01651NavItem,
  {
    kind: "header",
    title: "Fullstack",
  },
  gm01701NavItem,
];

export const flatLearnNavItem = flattenNavigation(learnNavItem);
