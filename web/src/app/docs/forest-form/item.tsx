import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";
import { createDocsLibrary, toHeaderSection } from "~/utils/docsLibrary";

import { formControllerNavItem } from "./controller/item";
import { formCustomInputsNavItem } from "./custom-inputs/item";
import { formEnumFieldsNavItem } from "./enum-fields/item";
import { formFieldsNavItem } from "./fields/item";
import { formInstallationNavItem } from "./getting-started/Installation/item";
import { formOverviewNavItem } from "./getting-started/Overview/item";
import { formGutterNavItem } from "./gutter/item";
import { formNotificationsNavItem } from "./notifications/item";
import { formSeverityNavItem } from "./severity/item";
import { formUiFieldsNavItem } from "./ui-fields/item";

/**
 * The Form guide pages, in reading order.
 */
export const formGuideItems: NavigationItemExt<Route>[] = [
  formControllerNavItem,
  formSeverityNavItem,
  formNotificationsNavItem,
  formGutterNavItem,
  formFieldsNavItem,
  formEnumFieldsNavItem,
  formUiFieldsNavItem,
  formCustomInputsNavItem,
];

/**
 * The Form guide pages that aren't field sections, in reading order.
 */
export const formGuidePages: NavigationItemExt<Route>[] = [
  formControllerNavItem,
  formSeverityNavItem,
  formNotificationsNavItem,
  formGutterNavItem,
  formCustomInputsNavItem,
];

/**
 * The Form field sections, each a page of fields.
 */
export const formFieldSections: NavigationItemExt<Route>[] = [
  formFieldsNavItem,
  formEnumFieldsNavItem,
  formUiFieldsNavItem,
];

/**
 * Navigation and search of the Forest Form docs.
 */
export const formDocs = createDocsLibrary(
  [
    { kind: "header", title: "Getting Started" },
    formOverviewNavItem,
    formInstallationNavItem,
    { kind: "divider" },
    { kind: "header", title: "Forest Form" },
    { title: "Contents", href: "/docs/forest-form" },
    { kind: "header", title: "Guides" },
    ...formGuidePages,
    ...formFieldSections.flatMap(toHeaderSection),
  ],
  "form"
);
