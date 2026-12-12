import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";
import { createDocsLibrary } from "~/utils/docsLibrary";

import { configEslintNavItem } from "./eslint/item";
import { configInstallationNavItem } from "./installation/item";
import { configKnipNavItem } from "./knip/item";
import { configPrettierNavItem } from "./prettier/item";
import { configTypeScriptNavItem } from "./typescript/item";
import { configViteNavItem } from "./vite/item";
import { configVitestNavItem } from "./vitest/item";

/**
 * The Forest Config pages, in reading order.
 */
export const configGuideItems: NavigationItemExt<Route>[] = [
  configInstallationNavItem,
  configEslintNavItem,
  configPrettierNavItem,
  configKnipNavItem,
  configTypeScriptNavItem,
  configViteNavItem,
  configVitestNavItem,
];

/**
 * Navigation and search of the Forest Config docs.
 */
export const configDocs = createDocsLibrary([
  { kind: "header", title: "Getting Started" },
  configInstallationNavItem,
  { kind: "divider" },
  { kind: "header", title: "Presets" },
  configEslintNavItem,
  configPrettierNavItem,
  configKnipNavItem,
  configTypeScriptNavItem,
  configViteNavItem,
  configVitestNavItem,
]);
