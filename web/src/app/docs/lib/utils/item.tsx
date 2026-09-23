import { NavigationItemExt } from "~/types/global";

import { retryAsyncNavItem } from "./retryAsync/item";

export const utilsNavItem: NavigationItemExt = {
  segment: "docs/lib/utils",
  title: "Utilities",
  description: "A collection of Forest-UI utilities.",
  children: [retryAsyncNavItem].toSorted((a, b) =>
    (a.title?.toLowerCase() ?? "") > (b.title?.toLowerCase() ?? "") ? 1 : -1
  ),
};
