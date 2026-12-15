import { readFileSync } from "fs";
import { resolve } from "path";

/**
 * The repo's `CHANGELOG.md`, read when the site is built. Next runs builds
 * from `web`.
 *
 * @returns The changelog's markdown.
 */
export function readChangelog(): string {
  return readFileSync(resolve(process.cwd(), "..", "CHANGELOG.md"), "utf8");
}
