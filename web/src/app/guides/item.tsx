import type { Route } from "next";

import type { GuideStep } from "~/components/guides/GuideSteps";
import { GuideTrack, GuideTrackId, guideTracks } from "~/constants/links";
import { NavigationItemExt } from "~/types/global";
import { DocsSearchOption } from "~/utils/docsSearch";
import flattenNavigation from "~/utils/flattenNavigation";

import { learnResourcesNavItem } from "./learn/resources/item";
import { librariesFormsAndValidationNavItem } from "./libraries/forms-and-validation/item";
import { librariesGrpcNavItem } from "./libraries/grpc/item";
import { librariesMuiNavItem } from "./libraries/mui/item";
import { librariesNextjsVsReactRouterNavItem } from "./libraries/nextjs-vs-react-router/item";
import { librariesOtherLibrariesNavItem } from "./libraries/other-libraries/item";
import { librariesPackageManagersNavItem } from "./libraries/package-managers/item";
import { librariesReactNavItem } from "./libraries/react/item";
import { librariesReactRouterModesNavItem } from "./libraries/react-router-modes/item";
import { librariesRuntimesNavItem } from "./libraries/runtimes/item";
import { librariesTanstackQueryNavItem } from "./libraries/tanstack-query/item";
import { librariesTauriNavItem } from "./libraries/tauri/item";
import { librariesTypeScriptNavItem } from "./libraries/typescript/item";
import { patternsAccessibilityNavItem } from "./patterns/accessibility/item";
import { patternsCommitsNavItem } from "./patterns/commits/item";
import { patternsComponentsNavItem } from "./patterns/components/item";
import { patternsContextProviderHookNavItem } from "./patterns/context-provider-hook/item";
import { patternsDataFetchingNavItem } from "./patterns/data-fetching/item";
import { patternsFormsNavItem } from "./patterns/forms/item";
import { patternsIndexFilesNavItem } from "./patterns/index-files/item";
import { patternsTestingNavItem } from "./patterns/testing/item";
import { patternsThemedComponentsNavItem } from "./patterns/themed-components/item";
import { startFolderStructureNavItem } from "./start/folder-structure/item";
import { startForestUiNavItem } from "./start/forest-ui/item";
import { startLintingNavItem } from "./start/linting/item";
import { startNamingNavItem } from "./start/naming/item";
import { startPackageJsonNavItem } from "./start/package-json/item";
import { startTypeScriptConfigNavItem } from "./start/typescript-config/item";
import { startViteReactRouterNavItem } from "./start/vite-react-router/item";
import { startYarnNavItem } from "./start/yarn/item";

/**
 * The articles of each track, in reading order.
 */
export const guideArticles: Record<GuideTrackId, NavigationItemExt<Route>[]> = {
  learn: [learnResourcesNavItem],
  start: [
    startPackageJsonNavItem,
    startYarnNavItem,
    startViteReactRouterNavItem,
    startTypeScriptConfigNavItem,
    startLintingNavItem,
    startFolderStructureNavItem,
    startNamingNavItem,
    startForestUiNavItem,
  ],
  libraries: [
    librariesReactNavItem,
    librariesTypeScriptNavItem,
    librariesMuiNavItem,
    librariesNextjsVsReactRouterNavItem,
    librariesReactRouterModesNavItem,
    librariesTanstackQueryNavItem,
    librariesFormsAndValidationNavItem,
    librariesGrpcNavItem,
    librariesTauriNavItem,
    librariesPackageManagersNavItem,
    librariesRuntimesNavItem,
    librariesOtherLibrariesNavItem,
  ],
  patterns: [
    patternsComponentsNavItem,
    patternsIndexFilesNavItem,
    patternsThemedComponentsNavItem,
    patternsContextProviderHookNavItem,
    patternsDataFetchingNavItem,
    patternsFormsNavItem,
    patternsTestingNavItem,
    patternsAccessibilityNavItem,
    patternsCommitsNavItem,
  ],
};

/**
 * A track's articles as steps, without the icons and illustrations that can't
 * be passed to a client component.
 *
 * @param id - The track.
 * @returns Its steps, in order.
 */
export function guideSteps(id: GuideTrackId): GuideStep[] {
  return guideArticles[id].map((article) => ({
    href: article.href,
    title: String(article.title),
    ...(typeof article.description === "string" && {
      description: article.description,
    }),
  }));
}

/**
 * Where an article sits among the guides.
 */
export interface GuideLocation {
  track: GuideTrack;
  article: NavigationItemExt<Route>;
  /** The article's position in its track, from 0. */
  index: number;
}

/**
 * Finds an article by its route.
 *
 * @param href - The article's route.
 * @returns Its track and position, or undefined for any other route.
 */
export function findGuide(href: string): GuideLocation | undefined {
  for (const track of guideTracks) {
    const index = guideArticles[track.id].findIndex(
      (article) => article.href === href
    );
    if (index >= 0) {
      return { track, article: guideArticles[track.id][index], index };
    }
  }
  return undefined;
}

/**
 * The previous and next article of each, across tracks.
 */
export const guideFlatNavigation = flattenNavigation(
  guideTracks.flatMap((track) => guideArticles[track.id])
);

/**
 * The guides' search index: each track and article.
 */
export const guideSearchOptions: DocsSearchOption[] = guideTracks.flatMap(
  (track) => [
    {
      title: track.title,
      href: track.href,
      kind: "page" as const,
      context: "Guides",
      description: track.description,
    },
    ...guideArticles[track.id].map((article) => ({
      title: String(article.title),
      href: article.href,
      kind: "page" as const,
      context: `Guides · ${track.title}`,
      ...(typeof article.description === "string" && {
        description: article.description,
      }),
    })),
  ]
);
