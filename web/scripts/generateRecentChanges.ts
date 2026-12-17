import { execFileSync } from "child_process";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "fs";
import { join, posix, relative, sep } from "path";

import {
  ChangelogRelease,
  ChangeType,
  parseChangelog,
  sectionsForScope,
} from "../src/utils/changelog";
import type { RecentChange } from "../src/utils/recentChanges";
import { DocsLibraryConfig } from "./libraries";
import { getModule } from "./library";

/** Changes an API page lists, newest first. */
const LIMIT = 5;

/**
 * Most modules a change can touch and still be listed: wider changes, such as
 * a fix across every component, say little about any one module.
 */
const MAX_PAGES = 3;

/** Changes worth a reader's notice; docs, tests and tooling are left out. */
const shownTypes: ChangeType[] = [
  "breaking",
  "feat",
  "fix",
  "perf",
  "revert",
  "refactor",
];

/**
 * Writes a file when its content changed, so an unchanged run doesn't make
 * `next dev` reload.
 */
function writeIfChanged(path: string, content: string) {
  if (existsSync(path) && readFileSync(path, "utf8") === content) return;
  writeFileSync(path, content);
}

/**
 * Maps each changelog commit to the files it changed, with git. Without git,
 * such as in the docs image, whose context leaves out `.git`, it reads the
 * map that CI generated before the image build.
 *
 * @param workspaceRoot - The repository's root folder.
 * @param releases - The changelog's releases.
 * @param path - Where the map is kept.
 * @returns The files of each commit, by full hash; none without git or a map.
 */
export function generateCommitFiles(
  workspaceRoot: string,
  releases: ChangelogRelease[],
  path: string
): Record<string, string[]> | null {
  const git = (args: string[], input?: string) =>
    execFileSync("git", args, {
      cwd: workspaceRoot,
      encoding: "utf8",
      input,
      maxBuffer: 64 * 1024 * 1024,
      stdio: ["pipe", "pipe", "ignore"],
    });
  try {
    git(["rev-parse", "--git-dir"]);
  } catch {
    return existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : null;
  }

  const hashes = releases.flatMap((release) =>
    release.sections.flatMap((section) =>
      section.entries.flatMap((entry) => entry.hash ?? [])
    )
  );
  // A hash missing from the history, e.g. after a rewrite, would stop git log.
  const known = git(["cat-file", "--batch-check"], `${hashes.join("\n")}\n`)
    .split("\n")
    .filter((line) => / commit /.test(line))
    .map((line) => line.split(" ")[0]);
  const map: Record<string, string[]> = {};
  if (known.length) {
    let current: string[] = [];
    for (const line of git(
      ["log", "--stdin", "--no-walk", "--name-only", "--format=@@%H"],
      `${known.join("\n")}\n`
    ).split("\n")) {
      if (line.startsWith("@@")) map[line.slice(2)] = current = [];
      else if (line) current.push(line);
    }
  }
  writeIfChanged(path, `${JSON.stringify(map)}\n`);
  return map;
}

/**
 * Lists a library's modules as `getModule` names them, e.g.
 * `components/Account`: each folder or source file in a category folder.
 */
function findModules(srcDir: string): Set<string> {
  const modules = new Set<string>();
  for (const category of readdirSync(srcDir)) {
    if (!statSync(join(srcDir, category)).isDirectory()) continue;
    for (const name of readdirSync(join(srcDir, category))) {
      if (/^index\.tsx?$|\.test\.tsx?$|\.d\.ts$/.test(name)) continue;
      if (
        statSync(join(srcDir, category, name)).isDirectory() ||
        /\.tsx?$/.test(name)
      )
        modules.add(getModule(`${category}/${name}`));
    }
  }
  return modules;
}

/**
 * Finds the API pages an entry's commit touched: the modules of the library
 * source files it changed.
 */
function pagesByFiles(
  files: string[],
  srcPrefix: string,
  modules: Set<string>,
  apiRoute: string
): string[] {
  return files.flatMap((file) => {
    if (!file.startsWith(srcPrefix)) return [];
    const module = getModule(file.slice(srcPrefix.length));
    return modules.has(module) ? `${apiRoute}/${module}` : [];
  });
}

/**
 * Finds the API pages whose module an entry names, as a whole word. Only
 * modules named after a symbol (e.g. `InfoLabel`, `useClipboard`) match, as
 * plain words would match too much.
 */
function pagesByName(subject: string, routes: string[]): string[] {
  return routes.filter((route) => {
    const name = route.split("/").at(-1) ?? "";
    return /[A-Z]/.test(name) && new RegExp(`\\b${name}\\b`).test(subject);
  });
}

/**
 * Generates, for each library, the changelog entries that touched each API
 * module page, newest first, into `src/gen/recentChanges.ts`. Entries match a
 * module through the files their commits changed; without the commit map,
 * through the module's name in the entry's subject.
 *
 * @param appRoot - The docs app's folder.
 * @param workspaceRoot - The repository's root folder.
 * @param libraries - The documented libraries.
 */
export function generateRecentChanges(
  appRoot: string,
  workspaceRoot: string,
  libraries: DocsLibraryConfig[]
): void {
  const releases = parseChangelog(
    readFileSync(join(workspaceRoot, "CHANGELOG.md"), "utf8")
  );
  const genDir = join(appRoot, "src", "gen");
  mkdirSync(genDir, { recursive: true });
  const commitFiles = generateCommitFiles(
    workspaceRoot,
    releases,
    join(genDir, "commitFiles.json")
  );
  if (!commitFiles)
    console.warn(
      "⚠️ No git history or commit map: recent changes match pages by name"
    );

  const lines = ['import type { RecentChange } from "~/utils/recentChanges";'];
  for (const library of libraries) {
    const modules = findModules(library.srcDir);
    const apiRoute = `${library.docsRoute}/api`;
    const routes = [...modules].map((module) => `${apiRoute}/${module}`);
    const srcPrefix = `${relative(workspaceRoot, library.srcDir).split(sep).join(posix.sep)}/`;
    const scope = library.docsRoute.split("/").at(-1) ?? "";
    const pages: Record<string, RecentChange[]> = {};

    for (const release of releases)
      for (const section of sectionsForScope(release, scope)) {
        if (!shownTypes.includes(section.type)) continue;
        for (const entry of section.entries) {
          const files = entry.hash ? commitFiles?.[entry.hash] : undefined;
          const matched = new Set(
            files
              ? pagesByFiles(files, srcPrefix, modules, apiRoute)
              : pagesByName(entry.subject, routes)
          );
          if (matched.size > MAX_PAGES) continue;
          for (const route of matched) {
            const changes = (pages[route] ??= []);
            if (changes.length < LIMIT)
              changes.push({
                version: release.version,
                type: section.type,
                typeLabel: section.title,
                subject: entry.subject,
              });
          }
        }
      }

    lines.push(
      "",
      `/** Recent changes of each ${library.packageName} API page, newest first. */`,
      `export const ${library.id}RecentChanges: Record<string, RecentChange[]> = ${JSON.stringify(pages, null, 2)};`
    );
  }
  writeIfChanged(join(genDir, "recentChanges.ts"), `${lines.join("\n")}\n`);
}
