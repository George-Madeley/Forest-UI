import { NavigationItemExt } from "~/types/global";

import { labelsNavItem } from "./labels/item";
import { retryAsyncNavItem } from "./retryAsync/item";

export const utilsNavItem: NavigationItemExt = {
  segment: "forest-ui/lib/utils",
  title: "Utilities",
  description: "A collection of Forest-UI utilities.",
  children: [labelsNavItem, retryAsyncNavItem].toSorted((a, b) =>
    (a.title?.toLowerCase() ?? "") > (b.title?.toLowerCase() ?? "") ? 1 : -1
  ),
};
