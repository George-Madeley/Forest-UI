import { createHash } from "crypto";
import {
  existsSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "fs";
import { dirname, join, relative } from "path";
import { fileURLToPath } from "url";

import { generateApi } from "./generateApi";
import { generateDependencies } from "./generateDependencies";
import { DocsLibraryConfig, getDocsLibraries } from "./libraries";
import { createLibraryContext } from "./library";

/**
 * Absolute file path for this module.
 */
const __filename = fileURLToPath(import.meta.url);

/**
 * Directory containing this module.
 */
const __dirname = dirname(__filename);

/**
 * App root path (assuming this file is scripts/generate/index.ts).
 */
const appRoot = join(__dirname, "..");

/**
 * Workspace root path (one level above app root).
 */
const workspaceRoot = join(appRoot, "..");

/**
 * Folder of the generated API reference and dependency tables.
 */
const genDir = join(appRoot, "src", "gen");

/**
 * File holding the hash of the inputs the generated files were made from.
 */
const hashFile = join(genDir, ".inputs-hash");

/**
 * Lists every file in a folder, recursively, in a stable order.
 *
 * @param dir - Absolute folder path.
 * @returns Absolute file paths, or none if the folder doesn't exist.
 */
function listFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .sort()
    .flatMap((name) => {
      const path = join(dir, name);
      return statSync(path).isDirectory() ? listFiles(path) : [path];
    });
}

/**
 * Hashes everything the API reference and dependency tables are generated
 * from: the generators, each library's sources and config, the docs pages that
 * exist (by path), and the lockfile, which pins the types the API refers to.
 *
 * @param libraries - The documented libraries.
 * @returns A hex digest.
 */
function hashInputs(libraries: DocsLibraryConfig[]): string {
  const hash = createHash("sha256");
  const contents = [
    ...listFiles(join(appRoot, "scripts")),
    join(workspaceRoot, "yarn.lock"),
    join(workspaceRoot, "package.json"),
    join(workspaceRoot, "tsconfig.json"),
    ...libraries.flatMap((library) => {
      const libRoot = join(library.srcDir, "..");
      return [
        ...listFiles(library.srcDir),
        join(libRoot, "package.json"),
        ...readdirSync(libRoot)
          .filter((name) => /^tsconfig.*\.json$/.test(name))
          .map((name) => join(libRoot, name)),
      ];
    }),
  ];
  for (const file of contents) {
    if (!existsSync(file)) continue;
    hash.update(relative(workspaceRoot, file));
    hash.update(readFileSync(file));
  }
  for (const library of libraries) {
    /** The library's docs folder. */
    const docsDir = join(
      appRoot,
      "src",
      "app",
      ...library.docsRoute.split("/").filter(Boolean)
    );
    for (const file of listFiles(docsDir))
      if (file.endsWith("page.tsx")) hash.update(relative(appRoot, file));
  }
  return hash.digest("hex");
}

/**
 * Runs all generation tasks required before Next config export/build:
 * 1) dependency analysis output
 * 2) API reference of each library (search index, nav, and API pages)
 *
 * The first two are skipped when their inputs are unchanged since the last
 * run, which also makes the second config load by `next dev`'s child process
 * cheap.
 */
export async function runPrebuildGenerators(): Promise<void> {
  const libraries = getDocsLibraries(workspaceRoot);
  const hash = hashInputs(libraries);
  const upToDate =
    existsSync(hashFile) &&
    readFileSync(hashFile, "utf8") === hash &&
    ["api", "deps"].every((dir) => existsSync(join(genDir, dir)));

  if (upToDate) {
    console.log("✅ Generated API docs are up to date");
  } else {
    for (const dir of ["api", "deps"])
      rmSync(join(genDir, dir), { recursive: true, force: true });
    for (const library of libraries) {
      await generateDependencies(appRoot, library.srcDir, library.id);
      await generateApi(appRoot, createLibraryContext(appRoot, library));
    }
    writeFileSync(hashFile, hash);
  }
}
