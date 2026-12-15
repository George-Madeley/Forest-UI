import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "fs";
import { join } from "path";

import {
  ChangelogRelease,
  compareVersions,
  parseChangelog,
  sectionsForScope,
} from "../src/utils/changelog";
import type { MigrationRelease } from "../src/utils/migrations";
import { DocsLibraryConfig } from "./libraries";

/** A release version, e.g. `2.1.0` or `3.0.0-develop.1`. */
const versionPattern = /^\d+\.\d+\.\d+(?:-[\w.]+)?$/;

/** A guide's breaking changes section. */
const breakingHeading = /^## Breaking changes$/m;

/**
 * Lists a library's migration guides: the folders under its `migration` docs
 * folder named after a version and holding a `content.mdx`.
 *
 * @param docsDir - The library's docs folder.
 * @returns The guides' versions, with their content.
 */
function readGuides(docsDir: string): Map<string, string> {
  const dir = join(docsDir, "migration");
  if (!existsSync(dir)) return new Map();
  return new Map(
    readdirSync(dir)
      .filter(
        (name) =>
          versionPattern.test(name) &&
          existsSync(join(dir, name, "content.mdx"))
      )
      .map((name) => [
        name,
        readFileSync(join(dir, name, "content.mdx"), "utf8"),
      ])
  );
}

/**
 * Steps a library's migration goes through: its releases from the first, each
 * with its guide when it has one, then the guides written ahead of a release.
 *
 * @param library - The library.
 * @param firstRelease - Its first release.
 * @param releases - The changelog's releases, newest first.
 * @param guides - Its guides' content, by version.
 * @returns The releases, oldest first.
 * @throws When a guide is for a past version that isn't a release.
 */
function migrationReleases(
  library: DocsLibraryConfig,
  firstRelease: string,
  releases: ChangelogRelease[],
  guides: Map<string, string>
): MigrationRelease[] {
  const scope = library.docsRoute.split("/").at(-1) ?? "";
  const latest = releases[0]?.version ?? "0.0.0";
  const href = (version: string) => `${library.docsRoute}/migration/${version}`;

  const stray = [...guides.keys()].filter(
    (version) =>
      compareVersions(version, latest) <= 0 &&
      !releases.some((release) => release.version === version)
  );
  if (stray.length)
    throw new Error(
      `${library.packageName} has migration guides for versions that weren't released: ${stray.join(", ")}`
    );

  const released = releases
    .filter((release) => compareVersions(release.version, firstRelease) >= 0)
    .reverse()
    .map<MigrationRelease>((release) => {
      const guide = guides.get(release.version);
      const first = release.version === firstRelease;
      return {
        version: release.version,
        date: release.date,
        ...(guide !== undefined && { href: href(release.version) }),
        breaking:
          guide !== undefined
            ? breakingHeading.test(guide)
            : !first &&
              sectionsForScope(release, scope).some(
                (section) => section.type === "breaking"
              ),
        upcoming: false,
      };
    });

  const missing = released.filter(
    (release) => release.version !== firstRelease && !release.href
  );
  if (missing.length)
    console.warn(
      `⚠️ ${library.packageName} has no migration guide for ${missing.map((release) => release.version).join(", ")}; the planner shows their changelog entries`
    );

  const upcoming = [...guides]
    .filter(([version]) => compareVersions(version, latest) > 0)
    .sort(([a], [b]) => compareVersions(a, b))
    .map<MigrationRelease>(([version, guide]) => ({
      version,
      href: href(version),
      breaking: breakingHeading.test(guide),
      upcoming: true,
    }));

  return [...released, ...upcoming];
}

/**
 * Writes a file when its content changed, so an unchanged run doesn't make
 * `next dev` reload.
 */
function writeIfChanged(path: string, content: string) {
  if (existsSync(path) && readFileSync(path, "utf8") === content) return;
  writeFileSync(path, content);
}

/**
 * Generates the migration planner's data from the changelog and the guides in
 * each library's `migration` docs folder:
 * - `src/gen/migrations/index.ts`: each library's releases, oldest first
 * - `src/gen/migrations/guides.ts`: each library's guides, by version, for
 *   the planner to render the guides of an upgrade on one page
 *
 * @param appRoot - The docs app's folder.
 * @param workspaceRoot - The repository's root folder.
 * @param libraries - The documented libraries; those with a `firstRelease`
 *   have guides.
 */
export function generateMigrations(
  appRoot: string,
  workspaceRoot: string,
  libraries: DocsLibraryConfig[]
): void {
  const releases = parseChangelog(
    readFileSync(join(workspaceRoot, "CHANGELOG.md"), "utf8")
  );
  const outDir = join(appRoot, "src", "gen", "migrations");
  mkdirSync(outDir, { recursive: true });

  const index = ['import type { MigrationRelease } from "~/utils/migrations";'];
  const imports = ['import type { MDXContent } from "mdx/types";'];
  const guideMaps: string[] = [];

  for (const library of libraries) {
    if (!library.firstRelease) continue;
    const docsDir = join(
      appRoot,
      "src",
      "app",
      ...library.docsRoute.split("/").filter(Boolean)
    );
    const guides = readGuides(docsDir);
    const steps = migrationReleases(
      library,
      library.firstRelease,
      releases,
      guides
    );

    index.push(
      "",
      `/** Releases of ${library.packageName}, oldest first. */`,
      `export const ${library.id}Migrations: MigrationRelease[] = ${JSON.stringify(steps, null, 2)};`
    );

    const entries = steps
      .filter((step) => step.href)
      .map((step) => {
        const name = `${library.id}_${step.version.replace(/\W/g, "_")}`;
        imports.push(`import ${name} from "~/app${step.href}/content.mdx";`);
        return `  "${step.version}": ${name},`;
      });
    guideMaps.push(
      "",
      `/** Migration guides of ${library.packageName}, by version. */`,
      `export const ${library.id}MigrationGuides: Record<string, MDXContent> = {`,
      ...entries,
      "};"
    );
  }

  writeIfChanged(join(outDir, "index.ts"), `${index.join("\n")}\n`);
  writeIfChanged(
    join(outDir, "guides.ts"),
    `${[...imports, ...guideMaps].join("\n")}\n`
  );
}
