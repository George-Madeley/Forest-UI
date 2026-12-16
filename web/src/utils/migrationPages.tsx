import Alert from "@mui/material/Alert";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { MDXContent } from "mdx/types";
import type { Metadata, Route } from "next";
import { Suspense } from "react";

import MarkdownContent from "~/components/markdown/MarkdownContent";
import MigrationPlanner, {
  MigrationStep,
} from "~/components/migration/MigrationPlanner";
import MigrationPlannerWithParams from "~/components/migration/MigrationPlannerWithParams";
import MigrationReleaseChips from "~/components/migration/MigrationReleaseChips";
import NextLink from "~/components/NextLink";
import {
  migrationLibraries,
  MigrationLibraryId,
  releaseTitle,
} from "~/constants/migrations";
import {
  forestGeoMapMigrationGuides,
  forestUiMigrationGuides,
} from "~/gen/migrations/guides";
import { parseChangelog, sectionsForScope } from "~/utils/changelog";
import { readChangelog } from "~/utils/readChangelog";

import { nestedHeadings } from "../../mdx-components";

/** Each library's migration guides, by version. */
const migrationGuides: Record<
  MigrationLibraryId,
  Record<string, MDXContent>
> = {
  ui: forestUiMigrationGuides,
  geomap: forestGeoMapMigrationGuides,
};

/**
 * A release of a library.
 *
 * @throws When the library has no such release.
 */
function findRelease(id: MigrationLibraryId, version: string) {
  const { releases } = migrationLibraries[id];
  const index = releases.findIndex((release) => release.version === version);
  if (index < 0)
    throw new Error(`${migrationLibraries[id].packageName} has no ${version}`);
  return { release: releases[index], previous: releases[index - 1] };
}

/**
 * Metadata of a migration guide.
 *
 * @param id - The library.
 * @param version - The release the guide is for.
 * @returns The guide's title and description.
 */
export function migrationGuideMetadata(
  id: MigrationLibraryId,
  version: string
): Metadata {
  const { packageName } = migrationLibraries[id];
  return {
    title: `Migrating to ${version}`,
    description: `What to change in a project that uses ${packageName} when it moves to ${version}.`,
  };
}

/**
 * A migration guide's page: its release's details and links, then the guide.
 *
 * @param Content - The guide's compiled `content.mdx`.
 * @param id - The library.
 * @param version - The release the guide is for.
 * @returns The page component.
 */
export function migrationGuidePage(
  Content: MDXContent,
  id: MigrationLibraryId,
  version: string
) {
  return function Page() {
    const { docsRoute } = migrationLibraries[id];
    const { release, previous } = findRelease(id, version);
    return (
      <Stack spacing={2}>
        <Stack
          direction="row"
          sx={{ gap: 2, flexWrap: "wrap", alignItems: "center" }}
        >
          <MigrationReleaseChips release={release} />
          {!release.upcoming && (
            <Link component={NextLink} href={`/changelog#v${version}` as Route}>
              Release notes
            </Link>
          )}
          {previous && (
            <Link
              component={NextLink}
              href={
                `${docsRoute}/migration?from=${previous.version}&to=${version}` as Route
              }
            >
              Plan an upgrade to {releaseTitle(release)}
            </Link>
          )}
        </Stack>
        <Content />
      </Stack>
    );
  };
}

/**
 * What changed for a library in a release without a guide: its breaking
 * changes and features from the changelog.
 */
function changelogSummary(id: MigrationLibraryId, version: string): string {
  const { scope, packageName } = migrationLibraries[id];
  const release = parseChangelog(readChangelog()).find(
    (release) => release.version === version
  );
  const sections = (release ? sectionsForScope(release, scope) : []).filter(
    (section) => section.type === "breaking" || section.type === "feat"
  );
  if (!sections.length)
    return `No breaking changes or new features in ${packageName}.`;
  return sections
    .map(
      (section) =>
        `#### ${section.title}\n\n${section.entries.map((entry) => entry.markdown).join("\n")}`
    )
    .join("\n\n");
}

/**
 * A library's releases with what to do for each: its guide, with headings
 * nested under the release's, or its changelog entries.
 */
function migrationSteps(id: MigrationLibraryId): MigrationStep[] {
  const guides = migrationGuides[id];
  return migrationLibraries[id].releases.map((release) => {
    const Guide = guides[release.version];
    return {
      ...release,
      content: Guide ? (
        <Guide components={nestedHeadings(`v${release.version}`)} />
      ) : (
        <Stack spacing={1}>
          <Alert severity="info">
            This release has no guide yet. Here are its changelog entries.
          </Alert>
          <MarkdownContent
            markdown={changelogSummary(id, release.version)}
            tocDepth={0}
          />
        </Stack>
      ),
    };
  });
}

interface MigrationPageProps {
  library: MigrationLibraryId;
}

/**
 * The upgrade planner of a library.
 */
export function MigrationPlannerPage({ library }: MigrationPageProps) {
  const plannerProps = {
    packageName: migrationLibraries[library].packageName,
    steps: migrationSteps(library),
  };
  return (
    <Stack spacing={2}>
      <Typography color="text.secondary" component="p" variant="subtitle1">
        Every release of {plannerProps.packageName} has a guide to what changes
        for a project that uses it: breaking changes with before and after code,
        deprecations, and new APIs worth adopting. Pick the version you&apos;re
        on to read the guides of your upgrade in order, and share the link with
        your team.
      </Typography>
      {/* The static page has no query, so it asks for the versions. */}
      <Suspense fallback={<MigrationPlanner {...plannerProps} range={{}} />}>
        <MigrationPlannerWithParams {...plannerProps} />
      </Suspense>
    </Stack>
  );
}

/**
 * Every release of a library, newest first, linking to its guide.
 */
export function MigrationGuidesPage({ library }: MigrationPageProps) {
  const { packageName, releases } = migrationLibraries[library];
  return (
    <Stack spacing={2}>
      <Typography color="text.secondary" component="p" variant="subtitle1">
        The migration guide of each release of {packageName}, newest first. A
        release without one links to its changelog entries.
      </Typography>
      <List>
        {releases
          .slice(1)
          .reverse()
          .map((release) => (
            <ListItem disableGutters divider key={release.version}>
              <ListItemText
                primary={
                  <Link
                    component={NextLink}
                    href={
                      (release.href ??
                        `/changelog#v${release.version}`) as Route
                    }
                  >
                    {releaseTitle(release)}
                  </Link>
                }
                secondary={<MigrationReleaseChips release={release} />}
                slotProps={{ secondary: { component: "div", sx: { mt: 0.5 } } }}
              />
            </ListItem>
          ))}
      </List>
    </Stack>
  );
}
