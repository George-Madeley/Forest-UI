"use client";

import useClipboard from "@forest/ui/hooks/useClipboard";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Route } from "next";
import { ReactNode } from "react";

import MigrationReleaseChips from "~/components/migration/MigrationReleaseChips";
import MigrationVersionRange, {
  MigrationVersionRangeValue,
} from "~/components/migration/MigrationVersionRange";
import NextLink from "~/components/NextLink";
import TocHeading from "~/components/toc/TocHeading";
import { releaseTitle } from "~/constants/migrations";
import { compareVersions } from "~/utils/changelog";
import { MigrationRelease } from "~/utils/migrations";

/** A release the planner can step through, with what to do for it. */
export interface MigrationStep extends MigrationRelease {
  /** The release's guide, or its changelog entries when it has none. */
  content: ReactNode;
}

export interface MigrationPlannerProps {
  packageName: string;
  /** The library's releases, oldest first. */
  steps: MigrationStep[];
  range: MigrationVersionRangeValue;
  /** Called when the reader picks other versions. */
  onRangeChange?: (range: MigrationVersionRangeValue) => void;
}

/**
 * Picks the version a project is on and the one it moves to, and shows the
 * migration guide of every release in between, oldest first.
 */
export default function MigrationPlanner({
  packageName,
  steps,
  range,
  onRangeChange,
}: MigrationPlannerProps) {
  const { canCopy, copied, copy } = useClipboard();
  const latest = steps.findLast((step) => !step.upcoming);
  const to = range.to ?? latest?.version;
  const between = range.from
    ? steps.filter(
        (step) =>
          compareVersions(step.version, range.from!) > 0 &&
          (!to || compareVersions(step.version, to) <= 0)
      )
    : [];
  const breaking = between.filter((step) => step.breaking).length;
  const titles = new Map(
    steps.map((step) => [step.version, releaseTitle(step)])
  );
  const changelogQuery = new URLSearchParams({
    ...(range.from && { from: range.from }),
    ...(to && { to }),
  });

  return (
    <Stack spacing={2}>
      <MigrationVersionRange
        formatVersion={(version) => titles.get(version) ?? version}
        onChange={(next) => onRangeChange?.(next)}
        range={range}
        versions={steps.map((step) => step.version).reverse()}
      />
      <Stack
        direction="row"
        sx={{ gap: 1, flexWrap: "wrap", alignItems: "center" }}
      >
        <Box role="status" sx={{ flex: 1, minWidth: 200 }}>
          {!range.from ? (
            <Alert severity="info">
              Pick the version of {packageName} you&apos;re on to see what to
              change for each release up to the one you&apos;re moving to.
            </Alert>
          ) : (
            <Typography color="text.secondary">
              {between.length === 0
                ? `Nothing to do: ${range.from} is already ${to ? `at or after ${to}` : "the latest"}.`
                : `${between.length} ${between.length === 1 ? "release" : "releases"} from ${range.from} to ${titles.get(to!) ?? to}, ${breaking || "none"} with breaking changes.`}
              {copied && " Link copied."}
            </Typography>
          )}
        </Box>
        {range.from && (
          <>
            {canCopy && (
              <Button
                onClick={() => void copy(window.location.href)}
                size="small"
              >
                {copied ? "Copied" : "Copy link"}
              </Button>
            )}
            <Button
              component={NextLink}
              href={`/changelog?${changelogQuery}` as Route}
              size="small"
            >
              Open in the changelog
            </Button>
          </>
        )}
      </Stack>
      {between.map((step) => (
        <Stack component="section" key={step.version} spacing={1}>
          <TocHeading id={`v${step.version}`} sx={{ mt: 3 }}>
            {`Migrating to ${releaseTitle(step)}`}
          </TocHeading>
          <Stack
            direction="row"
            sx={{ gap: 1, flexWrap: "wrap", alignItems: "center" }}
          >
            <MigrationReleaseChips release={step} />
            {step.href && (
              <Link component={NextLink} href={step.href as Route}>
                Open the guide
              </Link>
            )}
          </Stack>
          {step.content}
        </Stack>
      ))}
    </Stack>
  );
}
