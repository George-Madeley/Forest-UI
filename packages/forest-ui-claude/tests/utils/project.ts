import { spawnSync, type SpawnSyncReturns } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { afterEach, beforeEach } from "vitest";

/** The plugin's hooks folder. */
const hooksDir = join(import.meta.dirname, "..", "..", "hooks");

/**
 * Gives each test of the calling file its own temporary folder.
 *
 * @returns A getter for the current test's folder.
 */
export function tempDirPerTest(): () => string {
  /** The current test's folder. */
  let temp = "";
  beforeEach(() => {
    temp = mkdtempSync(join(tmpdir(), "forest-ui-claude-"));
  });
  afterEach(() => {
    rmSync(temp, { recursive: true, force: true });
  });
  return () => temp;
}

/**
 * Writes a JSON file, creating its folders.
 *
 * @param path - Absolute path of the file.
 * @param value - Contents.
 */
export function writeJson(path: string, value: object): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(value));
}

/**
 * Installs a fake package of the given version under `dir/node_modules`.
 *
 * @param dir - Folder whose `node_modules` gets the package.
 * @param name - Package name.
 * @param version - Package version.
 */
export function install(dir: string, name: string, version: string): void {
  writeJson(join(dir, "node_modules", name, "package.json"), { version });
}

/**
 * Creates a consumer project with the forest-ui repo as `imports/forest-ui`.
 *
 * @param temp - Folder to create it in.
 * @returns The project, forest-ui repo and plugin paths.
 */
export function createProject(temp: string) {
  /** The consumer project. */
  const project = join(temp, "app");
  /** The forest-ui repo, vendored as a submodule. */
  const root = join(project, "imports", "forest-ui");
  /** The plugin inside the submodule. */
  const pluginRoot = join(root, "packages", "forest-ui-claude");
  mkdirSync(pluginRoot, { recursive: true });
  return { project, root, pluginRoot };
}

/**
 * Runs a hook script as Claude Code does, with its JSON input on stdin.
 *
 * @param script - File name in the hooks folder.
 * @param input - Hook input.
 * @param pluginRoot - Value of `CLAUDE_PLUGIN_ROOT`.
 * @param projectDir - Value of `CLAUDE_PROJECT_DIR`.
 * @returns The finished process.
 */
export function runHook(
  script: string,
  input: object,
  pluginRoot: string,
  projectDir: string
): SpawnSyncReturns<string> {
  return spawnSync(process.execPath, [join(hooksDir, script)], {
    input: JSON.stringify(input),
    encoding: "utf8",
    env: {
      ...process.env,
      CLAUDE_PLUGIN_ROOT: pluginRoot,
      CLAUDE_PROJECT_DIR: projectDir,
    },
  });
}
