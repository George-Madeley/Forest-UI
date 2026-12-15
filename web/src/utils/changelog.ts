/** Section headings of release-notes-generator, as set in `release.config.ts`. */
export const changeTypes = [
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

export type ChangeType = (typeof changeTypes)[number]["id"] | "other";

/** `other` covers entries with no scope or one that is no longer used. */
export const changeScopes = [
  { id: "forest-ui", label: "forest-ui" },
  { id: "forest-geomap", label: "forest-geomap" },
  { id: "forest-form", label: "forest-form" },
  { id: "forest-config", label: "forest-config" },
  { id: "forest-ui-claude", label: "forest-ui-claude" },
  { id: "web", label: "web" },
  { id: "other", label: "Other" },
] as const;

export type ChangeScope = (typeof changeScopes)[number]["id"];

interface ChangelogEntry {
  scope: ChangeScope;
  /**
   * The entry's markdown, including its bold scope prefix.
   */
  markdown: string;
  /**
   * The commit's subject, without the scope or the commit link.
   */
  subject: string;
  /**
   * The full hash of the entry's commit. Breaking-change notes have none.
   */
  hash?: string;
}

export interface ChangelogSection {
  type: ChangeType;
  title: string;
  entries: ChangelogEntry[];
}

export interface ChangelogRelease {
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
const entryCommit = / \(\[[0-9a-f]+\]\([^)]*\/commit\/([0-9a-f]{40})\)\)/;

/**
 * Parses one changelog line into an entry.
 *
 * @param line - The line, starting with `- `.
 * @returns The entry.
 */
function parseEntry(line: string): ChangelogEntry {
  const scope = entryScope.exec(line);
  const commit = entryCommit.exec(line);
  return {
    scope: scope && isChangeScope(scope[1]) ? scope[1] : "other",
    markdown: line,
    subject: line
      .slice(scope ? scope[0].length : 2, commit ? commit.index : undefined)
      .trim(),
    ...(commit && { hash: commit[1] }),
  };
}

/**
 * Splits semantic-release's changelog into releases, their sections and
 * their entries, so it can be filtered by version, type and scope.
 *
 * @param markdown - The contents of `CHANGELOG.md`.
 * @returns The releases, newest first.
 */
export function parseChangelog(markdown: string): ChangelogRelease[] {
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
      current.sections.at(-1)?.entries.push(parseEntry(line));
    }
  }

  return releases;
}

/**
 * Orders two release versions, e.g. `1.10.0` after `1.9.0`, and a prerelease
 * such as `2.0.0-develop.3` before `2.0.0`.
 *
 * @param a - A version.
 * @param b - Another version.
 * @returns Negative when `a` is older, positive when newer, 0 when equal.
 */
export function compareVersions(a: string, b: string): number {
  const [coreA, preA] = a.split("-", 2);
  const [coreB, preB] = b.split("-", 2);
  const partsA = coreA.split(".").map(Number);
  const partsB = coreB.split(".").map(Number);
  for (let index = 0; index < 3; index++) {
    const diff = (partsA[index] ?? 0) - (partsB[index] ?? 0);
    if (diff) return diff;
  }
  if (preA === preB) return 0;
  if (preA === undefined) return 1;
  if (preB === undefined) return -1;
  return preA.localeCompare(preB, undefined, { numeric: true });
}

/**
 * The releases an upgrade goes through: those after `from`, up to and
 * including `to`.
 *
 * @param releases - The releases.
 * @param from - The version upgraded from; none means from the first release.
 * @param to - The version upgraded to; none means the latest.
 * @returns The releases in the range, in their original order.
 */
export function releasesBetween(
  releases: ChangelogRelease[],
  from?: string,
  to?: string
): ChangelogRelease[] {
  return releases.filter(
    (release) =>
      (!from || compareVersions(release.version, from) > 0) &&
      (!to || compareVersions(release.version, to) <= 0)
  );
}

/**
 * A release's sections with only the entries of one scope. Releases from
 * before entries had scopes count every entry for every scope.
 *
 * @param release - The release.
 * @param scope - The scope, e.g. `forest-ui`.
 * @returns The sections with an entry of the scope.
 */
export function sectionsForScope(
  release: ChangelogRelease,
  scope: string
): ChangelogSection[] {
  const scoped = release.sections.some((section) =>
    section.entries.some((entry) => entry.scope !== "other")
  );
  return release.sections
    .map((section) => ({
      ...section,
      entries: section.entries.filter(
        (entry) => !scoped || entry.scope === scope
      ),
    }))
    .filter((section) => section.entries.length);
}
