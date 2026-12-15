import { LayoutNavigation } from "@forest/ui/types/navigation";
import type { Route } from "next";

import { forestGeoMapMigrations, forestUiMigrations } from "~/gen/migrations";
import { DocsRoute } from "~/types/api";
import { NavigationItemExt } from "~/types/global";
import { ChangeScope } from "~/utils/changelog";
import { toHeaderSection } from "~/utils/docsLibrary";
import { MigrationRelease } from "~/utils/migrations";

/** The libraries with migration guides. */
export type MigrationLibraryId = "ui" | "geomap";

export interface MigrationLibrary {
  packageName: string;
  /** Route of the library's docs. */
  docsRoute: string;
  /** Commit scope of the library's changelog entries. */
  scope: ChangeScope;
  /** The library's releases, oldest first. */
  releases: MigrationRelease[];
}

export const migrationLibraries: Record<MigrationLibraryId, MigrationLibrary> =
  {
    ui: {
      packageName: "@forest/ui",
      docsRoute: "/docs/forest-ui",
      scope: "forest-ui",
      releases: forestUiMigrations,
    },
    geomap: {
      packageName: "@forest/geomap",
      docsRoute: "/docs/forest-geomap",
      scope: "forest-geomap",
      releases: forestGeoMapMigrations,
    },
  };

/**
 * Title of a release in lists and selects, marking a release that isn't out.
 *
 * @param release - The release.
 * @returns E.g. `2.1.0`, or `3.0.0 (next)`.
 */
export function releaseTitle(release: MigrationRelease): string {
  return release.upcoming ? `${release.version} (next)` : release.version;
}

/**
 * The Migration section of a library's docs: the upgrade planner, and the
 * release guides, newest first.
 *
 * @param id - The library.
 * @returns The section's navigation item.
 */
function migrationNavItem(id: MigrationLibraryId): NavigationItemExt<Route> {
  const { docsRoute, releases } = migrationLibraries[id];
  const item: NavigationItemExt<string> = {
    href: `${docsRoute}/migration`,
    title: "Migration",
    description:
      "Upgrade from one release to another, with a guide for each release.",
    children: [
      { title: "Upgrade planner", href: `${docsRoute}/migration` },
      {
        title: "Release guides",
        href: `${docsRoute}/migration/guides`,
        children: releases
          .filter((release) => release.href)
          .reverse()
          .map((release) => ({
            title: releaseTitle(release),
            href: release.href!,
          })),
      },
    ],
  };
  // Each href is a page's route, built from the library's docs route and its
  // releases, which TypeScript can't check against Route.
  return item as NavigationItemExt<Route>;
}

/**
 * The Migration section of a library's sidebar: a divider, its header, then
 * its pages.
 *
 * @param id - The library.
 * @returns The section's header and pages.
 */
export function migrationSection(
  id: MigrationLibraryId
): LayoutNavigation<DocsRoute> {
  return [{ kind: "divider" }, ...toHeaderSection(migrationNavItem(id))];
}
