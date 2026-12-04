/**
 * @packageDocumentation
 *
 * Checks that the plugin's generated API reference exists and is current.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import type { ForestUiInstall } from "./locate.ts";

/**
 * Checks the plugin's API reference: it must exist, and in a submodule have
 * been generated from the submodule's current commit. The npm package ships
 * it, generated for its own version.
 *
 * @param pluginRoot - Absolute path of the plugin.
 * @param install - The forest-ui libraries the project has.
 * @returns One message per problem.
 */
export function checkReferences(
  pluginRoot: string,
  install: ForestUiInstall
): string[] {
  const references = join(pluginRoot, "skills", "forest-ui", "references");
  if (!existsSync(join(references, "index.md")))
    return [
      install.kind === "submodule"
        ? "The forest-ui API reference hasn't been generated: run /forest-ui:init."
        : "The @forest/ui-claude package has no API reference: reinstall it.",
    ];

  const source = join(references, ".source");
  if (!install.repoRoot || !existsSync(source)) return [];
  let head: string;
  try {
    head = execFileSync("git", ["-C", install.repoRoot, "rev-parse", "HEAD"], {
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
