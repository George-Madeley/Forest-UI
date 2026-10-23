import { dirname, join } from "path";
import { fileURLToPath } from "url";

import { generateDependencies } from "./generateDependencies";
import { generateSymbols } from "./generateSymbols";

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
 * 3) @forest/ui symbol search index
 */
export async function runPrebuildGenerators(): Promise<void> {
  await generateDependencies(
    appRoot,
    join(workspaceRoot, "packages", "forest-ui", "src")
  );
  await generateSymbols(
    appRoot,
    join(workspaceRoot, "packages", "forest-ui", "src")
  );
}
