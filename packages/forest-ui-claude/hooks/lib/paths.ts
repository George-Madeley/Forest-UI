/**
 * @packageDocumentation
 *
 * Decides which edits to block in the forest-ui libraries the project has.
 */
import { isAbsolute, relative, resolve } from "node:path";

import type { ForestUiInstall } from "./locate.ts";

/**
 * @param parent - Absolute folder.
 * @param path - Absolute path.
 * @returns Whether `path` is `parent` or inside it.
 */
function isInside(parent: string, path: string): boolean {
  const rel = relative(parent, path);
  return rel === "" || (!rel.startsWith("..") && !isAbsolute(rel));
}

/**
 * Says why an edit must be blocked: Claude must not edit the forest-ui submodule
 * or the installed `@forest` packages from a consumer project.
 *
 * @param filePath - File being edited, absolute or relative to `projectDir`.
 * @param projectDir - Absolute path of the project Claude runs in.
 * @param install - The forest-ui libraries the project has.
 * @returns The reason to block the edit, or `null` to allow it.
 */
export function protectedEditReason(
  filePath: string,
  projectDir: string,
  install: ForestUiInstall
): string | null {
  const path = resolve(projectDir, filePath);
  if (!install.protectedDirs.some((dir) => isInside(dir, path))) return null;
  const where =
    install.kind === "submodule"
      ? "the forest-ui submodule, which this project vendors"
      : "an installed @forest package";
  return (
    `${relative(projectDir, path)} is in ${where}. Don't edit it here: change ` +
    "the project's own code instead, or make the change upstream in the forest-ui repo."
  );
}
