import { execFileSync } from "child_process";
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "fs";
import { dirname, join, posix, sep } from "path";

import { documentLibrary } from "../../../web/scripts/generateApi.ts";
import { getDocsLibraries } from "../../../web/scripts/libraries.ts";
import { createLibraryContext } from "../../../web/scripts/library.ts";
import { generateMarkdown, type MarkdownGuide } from "./generateMarkdown.ts";
import { mdxToMarkdown } from "./mdxToMarkdown.ts";

/**
 * The plugin's root folder (the parent of this `scripts` folder).
 */
const pluginRoot = join(import.meta.dirname, "..");

/**
 * Root of the forest-ui repo.
 */
const workspaceRoot = join(pluginRoot, "..", "..");

/**
 * The docs site, whose scripts document the libraries and whose pages hold
 * the guides.
 */
const webRoot = join(workspaceRoot, "web");

/**
 * @returns The forest-ui repo's current commit, or `null` outside a git checkout.
 */
function currentCommit(): string | null {
  try {
    return execFileSync("git", ["-C", workspaceRoot, "rev-parse", "HEAD"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
}

/**
 * Finds the folders under `dir` holding a docs page's `content.mdx`.
 *
 * @returns Paths relative to `dir`, with `/` separators, sorted.
 */
function findContentPages(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter(
      (path) => path.endsWith(`${sep}content.mdx`) || path === "content.mdx"
    )
    .map((path) => dirname(path).split(sep).join(posix.sep))
    .toSorted();
}

/**
 * Writes each library's API reference as markdown into the `references`
 * folder of its plugin skill, named after the last segment of its docs route
 * (e.g. `skills/forest-ui/references`).
 *
 * Consumers run this from their own project with `tsx`, so it must only import
 * `typescript` and Node built-ins. The library's peer types then resolve from
 * the consumer's `node_modules`.
 */
function generatePluginDocs(): void {
  for (const library of getDocsLibraries(workspaceRoot)) {
    const outDir = join(
      join(pluginRoot, "skills"),
      library.docsRoute.split("/").at(-1) ?? library.id,
      "references"
    );
    const api = documentLibrary(createLibraryContext(webRoot, library));
    const docsDir = join(
      webRoot,
      "src",
      "app",
      ...library.docsRoute.split("/").filter(Boolean)
    );
    const pages = findContentPages(docsDir).map((page) => ({
      route: page === "." ? library.docsRoute : `${library.docsRoute}/${page}`,
      path: `guides/${page === "." ? "index" : page}.md`,
      file: join(docsDir, page, "content.mdx"),
    }));
    const modules = new Set(api.symbols.map((symbol) => symbol.module));
    const resolveRoute = (route: string): string | null => {
      const apiModule = route.startsWith(`${library.docsRoute}/api/`)
        ? route.slice(`${library.docsRoute}/api/`.length)
        : null;
      if (apiModule !== null)
        return modules.has(apiModule) ? `api/${apiModule}.md` : null;
      return pages.find((page) => page.route === route)?.path ?? null;
    };
    const guides: MarkdownGuide[] = pages.map(({ route, path, file }) => {
      const content = mdxToMarkdown(file, { path, resolve: resolveRoute });
      return {
        route,
        path,
        title: /^# (.+)$/m.exec(content)?.[1] ?? posix.basename(route),
        content,
      };
    });
    const files = generateMarkdown(library.packageName, api, guides);

    for (const folder of ["api", "guides", "index"])
      rmSync(join(outDir, folder), { recursive: true, force: true });
    for (const file of files) {
      const path = join(outDir, file.path);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, `${file.content.trimEnd()}\n`);
    }
    // The plugin's SessionStart hook compares this with the submodule's HEAD.
    const commit = currentCommit();
    if (commit) writeFileSync(join(outDir, ".source"), `${commit}\n`);
    console.log(
      `✅ Wrote ${files.length} ${library.packageName} reference files (${guides.length} guides)`
    );
  }
}

generatePluginDocs();
