import { readFileSync } from "fs";
import { join } from "path";

import { parseChangelog } from "../src/utils/changelog";
import { generateCommitFiles } from "./generateRecentChanges";

/**
 * Writes the commit map that the docs' recent changes are matched with. CI
 * runs it before building the docs image, whose context leaves out `.git`.
 *
 * Usage: `yarn workspace web gen:commits`.
 */
const appRoot = join(__dirname, "..");
const workspaceRoot = join(appRoot, "..");
const releases = parseChangelog(
  readFileSync(join(workspaceRoot, "CHANGELOG.md"), "utf8")
);
const map = generateCommitFiles(
  workspaceRoot,
  releases,
  join(appRoot, "src", "gen", "commitFiles.json")
);
if (!map) {
  console.error("No git history to map the changelog's commits from");
  process.exit(1);
}
console.log(`✅ Mapped ${Object.keys(map).length} commits to their files`);
