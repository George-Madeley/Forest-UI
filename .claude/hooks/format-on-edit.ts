/**
 * @packageDocumentation
 *
 * PostToolUse hook: mirrors lint-staged (prettier, then eslint --fix) on the
 * edited file, and reports ESLint errors that remain back to Claude.
 */
import { spawnSync, SpawnSyncReturns } from "node:child_process";
import { existsSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

import { projectRoot, readHookInput } from "./hookInput";

const PRETTIER = /^\.(js|mjs|cjs|jsx|ts|mts|cts|tsx|json|html|md|mdx|css)$/;
const ESLINT = /^\.(js|mjs|cjs|jsx|ts|mts|cts|tsx)$/;

const root = projectRoot();

/**
 * Runs a binary from the root `node_modules/.bin`.
 * @param name - The binary name.
 * @param args - The arguments to pass.
 * @returns The finished process.
 */
function run(name: string, args: string[]): SpawnSyncReturns<string> {
  return spawnSync(join(root, "node_modules", ".bin", name), args, {
    cwd: root,
    encoding: "utf8",
  });
}

const filePath = readHookInput().tool_input?.file_path;
const abs = filePath ? resolve(root, filePath) : undefined;
const rel = abs ? relative(root, abs) : "";
const inProject =
  abs !== undefined &&
  existsSync(abs) &&
  !rel.startsWith("..") &&
  !rel.split(/[\\/]/).includes("node_modules");

if (abs && inProject) {
  const ext = extname(abs);

  if (PRETTIER.test(ext)) {
    run("prettier", ["--write", "--ignore-unknown", abs]);
  }

  if (ESLINT.test(ext)) {
    const result = run("eslint", ["--quiet", "--fix", abs]);
    if (result.status === 1) {
      console.error(`ESLint errors remain in ${rel}:\n${result.stdout}`);
      process.exit(2);
    }
  }
}
