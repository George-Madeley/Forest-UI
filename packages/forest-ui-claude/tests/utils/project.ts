import { spawnSync, type SpawnSyncReturns } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { afterEach, beforeEach } from "vitest";

import type { ForestUiInstall } from "../../hooks/lib/index.ts";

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
 * Creates a consumer project with the forest-ui repo as the git submodule
 * `imports/forest-ui`.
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
  mkdirSync(join(project, ".git"), { recursive: true });
  writeFileSync(
    join(project, ".gitmodules"),
    '[submodule "imports/forest-ui"]\n\tpath = imports/forest-ui\n\turl = ssh://example/forest-ui.git\n'
  );
  writeJson(join(root, "packages", "forest-ui", "package.json"), {
    name: "@forest/ui",
  });
  writeJson(join(pluginRoot, "package.json"), { name: "@forest/ui-claude" });
  return { project, root, pluginRoot };
}

/**
 * Creates a consumer project with `@forest/ui` and the plugin installed as npm
 * packages.
 *
 * @param temp - Folder to create it in.
 * @returns The project, `@forest/ui` package and plugin paths.
 */
export function createNpmProject(temp: string) {
  /** The consumer project. */
  const project = join(temp, "app");
  /** The installed `@forest/ui` package. */
  const ui = join(project, "node_modules", "@forest", "ui");
  /** The installed plugin package. */
  const pluginRoot = join(project, "node_modules", "@forest", "ui-claude");
  writeJson(join(project, "package.json"), {});
  writeJson(join(ui, "package.json"), { name: "@forest/ui", version: "2.0.0" });
  writeJson(join(pluginRoot, "package.json"), { name: "@forest/ui-claude" });
  return { project, ui, pluginRoot };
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

/**
 * Describes the forest-ui repo at `root` as a project's submodule.
 *
 * @param root - Absolute path of the submodule.
 * @returns The install, with both libraries.
 */
export function submoduleInstall(root: string): ForestUiInstall {
  return {
    kind: "submodule",
    packages: {
      "@forest/ui": join(root, "packages", "forest-ui"),
      "@forest/geomap": join(root, "packages", "forest-geomap"),
      "@forest/form": join(root, "packages", "forest-form"),
    },
    protectedDirs: [root],
    repoRoot: root,
  };
}
