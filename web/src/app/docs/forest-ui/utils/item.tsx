import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { isHtmlNavItem } from "./isHtml/item";
import { navigationNavItem } from "./navigation/item";
import { retryAsyncNavItem } from "./retryAsync/item";

export const utilsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils",
  title: "Utilities",
  description: "A collection of Forest-UI utilities.",
  children: [isHtmlNavItem, retryAsyncNavItem, navigationNavItem].toSorted(
    (a, b) =>
      (a.title?.toLowerCase() ?? "") > (b.title?.toLowerCase() ?? "") ? 1 : -1
  ),
};
