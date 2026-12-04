#!/usr/bin/env node
/**
 * @packageDocumentation
 *
 * Connects the forest-ui Claude Code plugin to Claude Code for the project in the
 * current folder. Run it from the project root:
 *
 * - submodule: `node <forest-ui>/packages/forest-ui-claude/scripts/connect.ts`
 * - npm: `npx forest-ui-claude`
 *
 * In a submodule it first generates the plugin's API reference (the npm
 * package ships it). It then adds the plugin's folder as a local marketplace
 * and installs the plugin from it, which Claude Code loads in place, so the
 * reference can be regenerated later without connecting again.
 *
 * Options: `--scope <local|user>` (default `local`: only you, in this project).
 * Claude Code records the plugin's absolute path, so `project`, which would
 * commit it, isn't offered.
 *
 * Consumers run this with Node and no dependencies: only Node built-ins.
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";

/**
 * Finds the plugin's root: the closest folder up from this script with a
 * `.claude-plugin/plugin.json`, as the script also runs compiled from `dist`.
 *
 * @returns Absolute path of the plugin.
 */
function findPluginRoot(): string {
  for (let dir = import.meta.dirname; ; dir = dirname(dir)) {
    if (existsSync(join(dir, ".claude-plugin", "plugin.json"))) return dir;
    if (dirname(dir) === dir) throw new Error("Can't find the plugin's root");
  }
}

/**
 * Runs a command in the project, showing its output.
 *
 * @param command - Executable.
 * @param args - Arguments.
 * @returns Whether it ran and exited with 0.
 */
function run(command: string, args: string[]): boolean {
  console.log(`$ ${[command, ...args].join(" ")}`);
  const result = spawnSync(command, args, { stdio: "inherit" });
  if (result.error) console.error(result.error.message);
  return result.status === 0;
}

const pluginRoot = findPluginRoot();
const scopeIndex = process.argv.indexOf("--scope");
const scope = (scopeIndex > 0 && process.argv[scopeIndex + 1]) || "local";
if (!["local", "user"].includes(scope)) {
  console.error("--scope must be local or user.");
  process.exit(1);
}

if (existsSync(join(pluginRoot, "..", "forest-ui", "package.json"))) {
  console.log("Generating the API reference from the forest-ui submodule…");
  if (
    !run("npx", [
      "--no-install",
      "tsx",
      join(pluginRoot, "scripts", "generatePluginDocs.ts"),
    ])
  ) {
    console.error(
      "Generating the reference failed. The project needs typescript and tsx as dev dependencies, e.g. `yarn add -D typescript tsx`."
    );
    process.exit(1);
  }
} else if (
  !existsSync(join(pluginRoot, "skills", "forest-ui", "references", "index.md"))
) {
  console.warn(
    "This copy of @forest/ui-claude has no API reference; reinstall the package."
  );
}

const connected =
  run("claude", [
    "plugin",
    "marketplace",
    "add",
    pluginRoot,
    "--scope",
    scope,
  ]) &&
  run("claude", ["plugin", "install", "forest-ui@forest-ui", "--scope", scope]);

if (!connected) {
  console.error(
    `Connecting failed. You can load the plugin for one session instead: claude --plugin-dir "${pluginRoot}"`
  );
  process.exit(1);
}
console.log(
  "Connected. Start a new Claude Code session in this project, then run /forest-ui:setup if the project isn't set up yet."
);
