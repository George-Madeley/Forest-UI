import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import { classesNavItem } from "./classes/item";
import { collectionsNavItem } from "./collections/item";
import { createTauriBridgeNavItem } from "./createTauriBridge/item";
import { filesNavItem } from "./files/item";
import UtilsIllustration from "./illustration";
import { isHtmlNavItem } from "./isHtml/item";
import { navigationNavItem } from "./navigation/item";
import { networkNavItem } from "./network/item";
import { numbersNavItem } from "./numbers/item";
import { randomNavItem } from "./random/item";
import { renderWithProvidersNavItem } from "./renderWithProviders/item";
import { resultNavItem } from "./result/item";
import { retryAsyncNavItem } from "./retryAsync/item";
import { retryStreamNavItem } from "./retryStream/item";
import { stringsNavItem } from "./strings/item";
import { zodNavItem } from "./zod/item";

export const utilsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils",
  title: "Utilities",
  description: "A collection of Forest-UI utilities.",
  illustration: UtilsIllustration,
  children: [
    classesNavItem,
    collectionsNavItem,
    createTauriBridgeNavItem,
    filesNavItem,
    isHtmlNavItem,
    retryAsyncNavItem,
    retryStreamNavItem,
    navigationNavItem,
    networkNavItem,
    numbersNavItem,
    randomNavItem,
    renderWithProvidersNavItem,
    resultNavItem,
    stringsNavItem,
    zodNavItem,
  ].toSorted((a, b) =>
    (a.title?.toLowerCase() ?? "") > (b.title?.toLowerCase() ?? "") ? 1 : -1
  ),
};
