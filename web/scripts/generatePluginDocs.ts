import { mkdirSync, rmSync, writeFileSync } from "fs";
import { dirname, join } from "path";

import { documentLibrary } from "./generateApi";
import { generateMarkdown } from "./generateMarkdown";
import { getDocsLibraries } from "./libraries";
import { createLibraryContext } from "./library";

/**
 * App root path (the parent of this `scripts` folder).
 */
const appRoot = join(__dirname, "..");

/**
 * Workspace root path (one level above app root).
 */
const workspaceRoot = join(appRoot, "..");

/**
 * The forest-ui Claude Code plugin's skills folder.
 */
const skillsDir = join(workspaceRoot, "packages", "forest-ui-claude", "skills");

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
      skillsDir,
      library.docsRoute.split("/").at(-1) ?? library.id,
      "references"
    );
    const files = generateMarkdown(
      library.packageName,
      documentLibrary(createLibraryContext(appRoot, library))
    );

    rmSync(join(outDir, "api"), { recursive: true, force: true });
    for (const file of files) {
      const path = join(outDir, file.path);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, `${file.content.trimEnd()}\n`);
    }
    console.log(
      `✅ Wrote ${files.length} ${library.packageName} reference files`
    );
  }
}

generatePluginDocs();
