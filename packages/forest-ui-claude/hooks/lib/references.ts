/**
 * @packageDocumentation
 *
 * Checks that the plugin's generated API reference exists and is current.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Checks the plugin's generated API reference: it must exist, and have been
 * generated from the submodule's current commit.
 *
 * @param pluginRoot - Absolute path of the plugin.
 * @param root - Absolute path of the forest-ui repo.
 * @returns One message per problem.
 */
export function checkReferences(pluginRoot: string, root: string): string[] {
  const references = join(pluginRoot, "skills", "forest-ui", "references");
  if (!existsSync(join(references, "index.md")))
    return [
      "The forest-ui API reference hasn't been generated: run /forest-ui:init.",
    ];

  const source = join(references, ".source");
  if (!existsSync(source)) return [];
  let head: string;
  try {
    head = execFileSync("git", ["-C", root, "rev-parse", "HEAD"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return [];
  }
  return readFileSync(source, "utf8").trim() === head
    ? []
    : [
        "The forest-ui API reference was generated from another forest-ui version: run /forest-ui:init again.",
      ];
}
