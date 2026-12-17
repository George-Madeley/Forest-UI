import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { alertVariantsNavItem } from "./alertVariants/item";
import { dotsNavItem } from "./dots/item";
import StylesIllustration from "./illustration";
import { meshNavItem } from "./mesh/item";
import { thinScrollbarNavItem } from "./thinScrollbar/item";
import { visuallyHiddenNavItem } from "./visuallyHidden/item";

export const stylesNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/styles",
  title: "Styles",
  description: "A collection of Forest-UI styles.",
  illustration: StylesIllustration,
  children: [
    alertVariantsNavItem,
    dotsNavItem,
    meshNavItem,
    thinScrollbarNavItem,
    visuallyHiddenNavItem,
  ].toSorted((a, b) =>
    (a.title?.toLowerCase() ?? "") > (b.title?.toLowerCase() ?? "") ? 1 : -1
  ),
};
