import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { collectionsNavItem } from "./collections/item";
import { deriveKeyNavItem } from "./deriveKey/item";
import UtilsIllustration from "./illustration";
import { isHtmlNavItem } from "./isHtml/item";
import { navigationNavItem } from "./navigation/item";
import { numbersNavItem } from "./numbers/item";
import { retryAsyncNavItem } from "./retryAsync/item";
import { stringsNavItem } from "./strings/item";

export const utilsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils",
  title: "Utilities",
  description: "A collection of Forest-UI utilities.",
  illustration: UtilsIllustration,
  children: [
    collectionsNavItem,
    deriveKeyNavItem,
    isHtmlNavItem,
    retryAsyncNavItem,
    navigationNavItem,
    numbersNavItem,
    stringsNavItem,
  ].toSorted((a, b) =>
    (a.title?.toLowerCase() ?? "") > (b.title?.toLowerCase() ?? "") ? 1 : -1
  ),
};
