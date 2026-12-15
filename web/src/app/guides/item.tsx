import type { Route } from "next";

import { GuideTrack, GuideTrackId, guideTracks } from "~/constants/links";
import { NavigationItemExt } from "~/types/global";
import { DocsSearchOption } from "~/utils/docsSearch";
import flattenNavigation from "~/utils/flattenNavigation";

import { learnResourcesNavItem } from "./learn/resources/item";

/**
 * The articles of each track, in reading order.
 */
export const guideArticles: Record<GuideTrackId, NavigationItemExt<Route>[]> = {
  learn: [learnResourcesNavItem],
  start: [],
  libraries: [],
  patterns: [],
};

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
