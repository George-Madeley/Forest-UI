"use client";

import FilterListIcon from "@mui/icons-material/FilterList";
import FilterListOffIcon from "@mui/icons-material/FilterListOff";
import Badge from "@mui/material/Badge";
import Button from "@mui/material/Button";
import Collapse from "@mui/material/Collapse";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import type { Route } from "next";
import { Fragment, useMemo, useState } from "react";

import MarkdownContent from "~/components/markdown/MarkdownContent";
import MigrationVersionRange, {
  MigrationVersionRangeValue,
} from "~/components/migration/MigrationVersionRange";
import NextLink from "~/components/NextLink";
import TocHeading from "~/components/toc/TocHeading";
import { migrationLibraries } from "~/constants/migrations";
import {
  ChangeScope,
  changeScopes,
  ChangeType,
  changeTypes,
  parseChangelog,
  releasesBetween,
} from "~/utils/changelog";

import Filter from "./Filter";

interface ChangelogViewProps {
  /**
   * The contents of `CHANGELOG.md`.
   */
  markdown: string;
  /**
   * The versions to show; all when unset.
   */
  range?: MigrationVersionRangeValue;
  /**
   * Called when the reader picks other versions. Without it, the version
   * filter is hidden.
   */
  onRangeChange?: (range: MigrationVersionRangeValue) => void;
}

/**
 * The changelog's releases, filtered by version, and by the scope and type of
 * each change. A release in the range with no matching change keeps its
 * heading, so the table of contents still finds it.
 */
export default function ChangelogView({
  markdown,
  range = {},
  onRangeChange,
}: ChangelogViewProps) {
  const releases = useMemo(() => parseChangelog(markdown), [markdown]);
  const [filtersToggled, setFiltersToggled] = useState<boolean>();
  const [scopes, setScopes] = useState<ChangeScope[]>([]);
  const [types, setTypes] = useState<ChangeType[]>([]);
  const rangeFilters = (range.from ? 1 : 0) + (range.to ? 1 : 0);
  const activeFilters = scopes.length + types.length + rangeFilters;
  const filtersOpen = filtersToggled ?? rangeFilters > 0;

  const filtered = releasesBetween(releases, range.from, range.to).map(
    (release) => ({
      ...release,
      sections: release.sections
        .filter((section) => !types.length || types.includes(section.type))
        .map((section) => ({
          ...section,
          entries: section.entries.filter(
            (entry) => !scopes.length || scopes.includes(entry.scope)
          ),
        }))
        .filter((section) => section.entries.length),
    })
  );
  const count = filtered
    .flatMap((release) => release.sections)
    .reduce((total, section) => total + section.entries.length, 0);

  return (
    <Stack>
      <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
        <Typography aria-live="polite" color="text.secondary" variant="body2">
          {count} {count === 1 ? "change" : "changes"}
          {rangeFilters > 0 &&
            ` in ${filtered.length} ${filtered.length === 1 ? "release" : "releases"}`}
        </Typography>
        {activeFilters > 0 && (
          <Button
            onClick={() => {
              setFiltersToggled(filtersOpen);
              setScopes([]);
              setTypes([]);
              if (rangeFilters) onRangeChange?.({});
            }}
            size="small"
          >
            Clear filters
          </Button>
        )}
        <Tooltip title={filtersOpen ? "Hide filters" : "Show filters"}>
          <IconButton
            aria-controls="changelog-filters"
            aria-expanded={filtersOpen}
            aria-label={filtersOpen ? "Hide filters" : "Show filters"}
            onClick={() => setFiltersToggled(!filtersOpen)}
            sx={{ ml: "auto" }}
          >
            <Badge badgeContent={activeFilters} color="primary">
              {filtersOpen ? <FilterListOffIcon /> : <FilterListIcon />}
            </Badge>
          </IconButton>
        </Tooltip>
      </Stack>
      <Collapse id="changelog-filters" in={filtersOpen}>
        <Stack spacing={1.5} sx={{ pt: 1 }}>
          {onRangeChange && (
            <MigrationVersionRange
              onChange={onRangeChange}
              range={range}
              versions={releases.map((release) => release.version)}
            />
          )}
          {range.from && (
            <Typography color="text.secondary" variant="body2">
              Plan this upgrade with the migration guides of{" "}
              {Object.values(migrationLibraries).map((library, index) => (
                <Fragment key={library.packageName}>
                  {index > 0 && " and "}
                  <Link
                    aria-label={`Plan this upgrade with the ${library.packageName} migration guides`}
                    component={NextLink}
                    href={
                      `${library.docsRoute}/migration?${new URLSearchParams({ from: range.from!, ...(range.to && { to: range.to }) })}` as Route
                    }
                  >
                    {library.packageName}
                  </Link>
                </Fragment>
              ))}
              .
            </Typography>
          )}
          <Stack sx={{ gap: 1.5, "& > *": { flex: 1 } }}>
            <Filter
              info="The package a change was made in. Other covers changes outside them."
              label="Scope"
              onChange={setScopes}
              options={changeScopes}
              placeholder="All scopes"
              selected={scopes}
            />
            <Filter
              info="The kind of change, from its Conventional Commits type."
              label="Type"
              onChange={setTypes}
              options={changeTypes}
              placeholder="All types"
              selected={types}
            />
          </Stack>
        </Stack>
      </Collapse>
      {filtered.map((release) => (
        <Stack key={release.version}>
          <Divider sx={{ my: 1 }} />
          <TocHeading id={`v${release.version}`}>{release.version}</TocHeading>
          <Stack direction="row" sx={{ gap: 2, mt: 0.5 }}>
            {release.date && (
              <Typography color="text.secondary" variant="body2">
                {release.date}
              </Typography>
            )}
            {release.compareUrl && (
              <Link href={release.compareUrl} variant="body2">
                Changes since the previous release
              </Link>
            )}
          </Stack>
          {release.sections.length ? (
            <MarkdownContent
              markdown={release.sections
                .map(
                  (section) =>
                    `### ${section.title}\n\n${section.entries
                      .map((entry) => entry.markdown)
                      .join("\n")}`
                )
                .join("\n\n")}
              tocDepth={1}
            />
          ) : (
            <Typography color="text.secondary" sx={{ mt: 2 }} variant="body2">
              No matching changes.
            </Typography>
          )}
        </Stack>
      ))}
    </Stack>
  );
}
