import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { meshNavItem } from "./mesh/item";

export const stylesNavItem: NavigationItemExt<Route> = {
  href: "/docs/lib/styles",
  title: "Styles",
  description: "A collection of Forest-UI styles.",
  children: [meshNavItem].toSorted((a, b) =>
    (a.title?.toLowerCase() ?? "") > (b.title?.toLowerCase() ?? "") ? 1 : -1
  ),
};
