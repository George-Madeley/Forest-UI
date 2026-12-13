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
import { useMemo, useState } from "react";

import SectionHeading from "~/components/layout/SectionHeading";
import MarkdownContent from "~/components/MarkdownContent";

import Filter from "./Filter";

/** Section headings of release-notes-generator, as set in `release.config.ts`. */
const changeTypes = [
  { id: "breaking", label: "Breaking changes", heading: "⚠ BREAKING CHANGES" },
  { id: "feat", label: "Features", heading: "Features" },
  { id: "fix", label: "Fixes", heading: "Fixes" },
  { id: "perf", label: "Performance", heading: "Performance Improvements" },
  { id: "revert", label: "Reverts", heading: "Reverts" },
  { id: "docs", label: "Documentation", heading: "Documentation" },
  { id: "style", label: "Styles", heading: "Styles" },
  { id: "refactor", label: "Refactors", heading: "Refactors" },
  { id: "test", label: "Tests", heading: "Tests" },
  { id: "build", label: "Build", heading: "Build" },
  { id: "ci", label: "CI/CD", heading: "CI/CD" },
  { id: "chore", label: "Chores", heading: "Chores" },
] as const;

type ChangeType = (typeof changeTypes)[number]["id"] | "other";

/** `other` covers entries with no scope or one that is no longer used. */
const changeScopes = [
  { id: "forest-ui", label: "forest-ui" },
  { id: "forest-geomap", label: "forest-geomap" },
  { id: "forest-form", label: "forest-form" },
  { id: "forest-config", label: "forest-config" },
  { id: "forest-ui-claude", label: "forest-ui-claude" },
  { id: "web", label: "web" },
  { id: "other", label: "Other" },
] as const;

type ChangeScope = (typeof changeScopes)[number]["id"];

interface ChangelogEntry {
  scope: ChangeScope;
  /**
   * The entry's markdown, including its bold scope prefix.
   */
  markdown: string;
}

interface ChangelogSection {
  type: ChangeType;
  title: string;
  entries: ChangelogEntry[];
}

interface ChangelogRelease {
  version: string;
  date?: string;
  /**
   * Link to the commits since the previous release.
   */
  compareUrl?: string;
  sections: ChangelogSection[];
}

const isChangeScope = (scope: string): scope is ChangeScope =>
  changeScopes.some((known) => known.id === scope);

const releaseHeading =
  /^## (?:\[([^\]]+)\]\(([^)]+)\)|(\S+))(?: \((\d{4}-\d{2}-\d{2})\))?/;
const sectionHeading = /^### (.+)$/;
const entryScope = /^- \*\*([^:*]+):\*\*/;

/**
 * Splits semantic-release's changelog into releases, their sections and
 * their entries, so it can be filtered by type and scope.
 *
 * @param markdown - The contents of `CHANGELOG.md`.
 * @returns The releases, newest first.
 */
function parseChangelog(markdown: string): ChangelogRelease[] {
  const releases: ChangelogRelease[] = [];

  for (const line of markdown.split("\n")) {
    const release = releaseHeading.exec(line);
    if (release) {
      releases.push({
        version: release[1] ?? release[3],
        compareUrl: release[2],
        date: release[4],
        sections: [],
      });
      continue;
    }

    const current = releases.at(-1);
    if (!current) continue;

    const heading = sectionHeading.exec(line);
    if (heading) {
      const title = heading[1].trim();
      const type = changeTypes.find((known) => known.heading === title);
      current.sections.push({
        type: type?.id ?? "other",
        title: type?.label ?? title,
        entries: [],
      });
      continue;
    }

    if (line.startsWith("- ")) {
      const scope = entryScope.exec(line)?.[1];
      current.sections.at(-1)?.entries.push({
        scope: scope && isChangeScope(scope) ? scope : "other",
        markdown: line,
      });
    }
  }

  return releases;
}

interface ChangelogViewProps {
  /**
   * The contents of `CHANGELOG.md`.
   */
  markdown: string;
}

/**
 * The changelog's releases, filtered by the scope and type of each change.
 * A release with no matching change keeps its heading, so the table of
 * contents still finds it.
 */
export default function ChangelogView({ markdown }: ChangelogViewProps) {
  const releases = useMemo(() => parseChangelog(markdown), [markdown]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [scopes, setScopes] = useState<ChangeScope[]>([]);
  const [types, setTypes] = useState<ChangeType[]>([]);
  const activeFilters = scopes.length + types.length;

  const filtered = releases.map((release) => ({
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
  }));
  const count = filtered
    .flatMap((release) => release.sections)
    .reduce((total, section) => total + section.entries.length, 0);

  return (
    <Stack>
      <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
        <Typography aria-live="polite" color="text.secondary" variant="body2">
          {count} {count === 1 ? "change" : "changes"}
        </Typography>
        {activeFilters > 0 && (
          <Button
            onClick={() => {
              setScopes([]);
              setTypes([]);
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
            onClick={() => setFiltersOpen((open) => !open)}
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
          <Filter
            label="Scope"
            onChange={setScopes}
            options={changeScopes}
            selected={scopes}
          />
          <Filter
            label="Type"
            onChange={setTypes}
            options={changeTypes}
            selected={types}
          />
        </Stack>
      </Collapse>
      {filtered.map((release) => (
        <Stack key={release.version}>
          <Divider sx={{ my: 1 }} />
          <SectionHeading id={`v${release.version}`}>
            {release.version}
          </SectionHeading>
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
