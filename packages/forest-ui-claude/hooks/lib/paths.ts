/**
 * @packageDocumentation
 *
 * Locates the forest-ui submodule and decides which edits to block in it.
 */
import { isAbsolute, relative, resolve } from "node:path";

/**
 * Returns the root of the forest-ui repo (the consumer's submodule) holding the
 * plugin at `<root>/packages/forest-ui-claude`.
 *
 * @param pluginRoot - Absolute path of the plugin.
 * @returns Absolute path of the forest-ui repo.
 */
export function forestUiRoot(pluginRoot: string): string {
  return resolve(pluginRoot, "..", "..");
}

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
 * Says why an edit must be blocked: Claude must not edit the vendored forest-ui
 * submodule from a consumer project. Edits are allowed when the project is the
 * forest-ui repo itself.
 *
 * @param filePath - File being edited, absolute or relative to
 *   `projectDir`.
 * @param projectDir - Absolute path of the project Claude runs in.
 * @param root - Absolute path of the forest-ui repo.
 * @returns The reason to block the edit, or `null` to allow it.
 */
export function protectedEditReason(
  filePath: string,
  projectDir: string,
  root: string
): string | null {
  if (isInside(root, projectDir)) return null;
  if (!isInside(root, resolve(projectDir, filePath))) return null;
  return (
    `${relative(projectDir, resolve(projectDir, filePath))} is in the forest-ui ` +
    "submodule, which this project vendors. Don't edit it here: change the " +
    "project's own code instead, or make the change upstream in the forest-ui repo."
  );
}
