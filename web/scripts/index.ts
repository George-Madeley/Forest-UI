import { rmSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

import { generateApi } from "./generateApi";
import { generateDependencies } from "./generateDependencies";
import { getDocsLibraries } from "./libraries";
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
 * Runs all generation tasks required before Next config export/build:
 * 1) dependency analysis output
 * 2) learn notes/content generation
 * 3) API reference of each library (search index, nav, and API pages)
 */
export async function runPrebuildGenerators(): Promise<void> {
  for (const dir of ["api", "deps"])
    rmSync(join(appRoot, "src", "gen", dir), { recursive: true, force: true });
  for (const library of getDocsLibraries(workspaceRoot)) {
    await generateDependencies(appRoot, library.srcDir, library.id);
    await generateApi(appRoot, createLibraryContext(appRoot, library));
  }
}
