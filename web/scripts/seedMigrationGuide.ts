import { execFileSync } from "child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";

import {
  compareVersions,
  parseChangelog,
  sectionsForScope,
} from "../src/utils/changelog";
import { getDocsLibraries } from "./libraries";

/**
 * Writes the draft of a library's migration guide for a release, from the
 * release's changelog entries, or, for the next release, from the commits
 * since the last one.
 *
 * Usage: `yarn workspace web seed:migration <library folder> <version>`, e.g.
 * `yarn workspace web seed:migration forest-ui 2.1.0`.
 */

const appRoot = join(__dirname, "..");
const workspaceRoot = join(appRoot, "..");
const [folder, version] = process.argv.slice(2);

if (!folder || !version) {
  console.error("Usage: seed:migration <library folder> <version>");
  process.exit(1);
}

const library = getDocsLibraries(workspaceRoot).find(
  (library) => library.docsRoute === `/docs/${folder}` && library.firstRelease
);
if (!library) {
  console.error(`${folder} has no migration guides`);
  process.exit(1);
}

/** A change to the library, from a changelog entry or a commit. */
interface Change {
  subject: string;
  /** Its breaking-change note. */
  breaking?: string;
}

/**
 * The library's features and breaking changes in a released version.
 *
 * @returns The features and the breaking-change notes, or none when the
 *   version isn't in the changelog.
 */
function releasedChanges(): { feats: Change[]; breaking: Change[] } | null {
  const releases = parseChangelog(
    readFileSync(join(workspaceRoot, "CHANGELOG.md"), "utf8")
  );
  const release = releases.find((release) => release.version === version);
  if (!release) {
    if (releases[0] && compareVersions(version, releases[0].version) <= 0)
      throw new Error(`${version} isn't in the changelog`);
    return null;
  }
  const entries = (type: string) =>
    sectionsForScope(release, folder)
      .filter((section) => section.type === type)
      .flatMap((section) => section.entries)
      .map((entry) => ({ subject: entry.subject }));
  return {
    feats: entries("feat"),
    breaking: entries("breaking").map((entry) => ({
      subject: entry.subject,
      breaking: entry.subject,
    })),
  };
}

/**
 * The library's features and breaking changes since the last release.
 *
 * @returns The features, and the commits with a breaking-change note.
 */
function unreleasedChanges(): { feats: Change[]; breaking: Change[] } {
  const latest = execFileSync(
    "git",
    ["describe", "--tags", "--abbrev=0", "--match", "v*"],
    { cwd: workspaceRoot, encoding: "utf8" }
  ).trim();
  const log = execFileSync(
    "git",
    ["log", "--reverse", "--format=%s%n%b%x00", `${latest}..HEAD`],
    { cwd: workspaceRoot, encoding: "utf8" }
  );
  const commits = log
    .split("\0")
    .map((commit) => commit.trim())
    .filter(Boolean)
    .flatMap((commit) => {
      const [header, ...body] = commit.split("\n");
      const match = /^(\w+)\(([^)]+)\)(!)?: (.+)$/.exec(header);
      if (!match || match[2] !== folder) return [];
      const note = /^BREAKING CHANGE: ([\s\S]+)$/m.exec(body.join("\n"));
      return [
        {
          type: match[1],
          subject: match[4],
          ...((note || match[3]) && {
            breaking: note?.[1].trim() ?? match[4],
          }),
        },
      ];
    });
  return {
    feats: commits.filter((commit) => commit.type === "feat"),
    breaking: commits.filter((commit) => commit.breaking),
  };
}

const { feats, breaking } = releasedChanges() ?? unreleasedChanges();
const dir = join(appRoot, "src", "app", "docs", folder, "migration", version);
if (existsSync(join(dir, "content.mdx"))) {
  console.error(`${dir}/content.mdx already exists`);
  process.exit(1);
}

/**
 * Escapes the characters MDX reads as JSX or expressions, outside inline code.
 *
 * @param text - Markdown from a changelog entry or commit.
 * @returns The markdown, safe in MDX.
 */
function escapeMdx(text: string): string {
  return text
    .split(/(`[^`]*`)/)
    .map((part, index) =>
      index % 2 ? part : part.replace(/[{}<>]/g, (char) => `\\${char}`)
    )
    .join("");
}

const id = folder.replace(/^forest-/, "");
const sections = [`# Migrating to ${version}`, ""];
if (!breaking.length && !feats.length)
  sections.push(
    `No changes required: ${version} doesn't change ${library.packageName}'s API.`
  );
else
  sections.push(
    `TODO: one paragraph on what ${version} brings to ${library.packageName}.`
  );
if (breaking.length)
  sections.push(
    "",
    "## Breaking changes",
    ...breaking.flatMap((change) => [
      "",
      `### ${escapeMdx(change.subject)}`,
      "",
      escapeMdx(change.breaking ?? ""),
      "",
      "TODO: before and after code.",
    ])
  );
if (feats.length)
  sections.push(
    "",
    "## Worth adopting",
    "",
    ...feats.map((change) => `- ${escapeMdx(change.subject)}`)
  );

mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "content.mdx"), `${sections.join("\n")}\n`);
writeFileSync(
  join(dir, "page.tsx"),
  `import {
  migrationGuideMetadata,
  migrationGuidePage,
} from "~/utils/migrationPages";

import Content from "./content.mdx";

export const metadata = migrationGuideMetadata("${id}", "${version}");

export default migrationGuidePage(Content, "${id}", "${version}");
`
);
console.log(`✅ Wrote the draft of ${dir}`);
