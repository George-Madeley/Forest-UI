/**
 * clone-submodules.ts
 *
 * Requirement
 * ----------
 * This script clones Git submodules **without using `git submodule` commands**.
 *
 * Why this exists:
 * - In Docker builds (and especially when this repo itself is checked out as a
 *   submodule), the `.git` metadata needed for `git submodule update --init
 *   --recursive` may not be present or may point outside the build context
 *   (e.g. `gitdir: ../../.git/modules/...`).
 * - As a result, `git submodule ...` can fail during `docker build`.
 *
 * What this script does instead:
 * - Reads `.gitmodules` as a plain text file and parses each
 *   `[submodule "..."]` section.
 * - For each submodule entry, clones `url` into `path`.
 * - If the destination directory already exists and is non-empty, it is treated
 *   as already populated and is skipped.
 * - If the destination directory exists but is empty, cloning still occurs.
 * - Optionally recurses into nested submodules when run with `--recursive`.
 *
 * Limitations / notes:
 * - This script cannot automatically pin submodules to the exact commit
 *   recorded by a superproject, because that SHA is stored in the
 *   superproject's Git metadata. Without access to that metadata, the best it
 *   can do is:
 *     - clone the default branch, or
 *     - clone the configured `branch = ...` in `.gitmodules` (if present).
 *
 * Usage
 * -----
 *   node scripts/clone-submodules.js
 *   tsx scripts/clone-submodules.ts
 *
 * Optional:
 *   tsx scripts/clone-submodules.ts --recursive
 *
 * Typical Docker usage (BuildKit recommended):
 *   RUN apk add --no-cache git ca-certificates
 *   RUN yarn dlx tsx scripts/clone-submodules.ts --recursive
 */

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";

interface Submodule {
  /** The name from `[submodule "name"]` section header. */
  name: string;
  /** Relative filesystem destination (e.g. `imports/notes`). */
  subPath: string;
  /** Clone URL for the submodule (HTTPS or SSH). */
  url: string;
  /**
   * Optional branch to clone, if specified in `.gitmodules` as `branch = ...`.
   * Note: this is not the same as the pinned commit in the superproject.
   */
  branch?: string;
}

/**
 * Runs a command and streams stdout/stderr to the current process.
 *
 * @param cmd - Executable name (e.g. `git`)
 * @param args - Arguments to pass (e.g. `["clone", "--depth", "1", url, dest]`)
 * @param cwd - Optional working directory for the process
 * @throws Error if the command exits with a non-zero status code
 */
function run(cmd: string, args: string[], cwd?: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      cwd,
      stdio: "inherit",
      env: process.env,
    });

    child.on("error", reject);

    child.on("exit", (code) => {
      if (code === 0) resolve();
      else {
        reject(
          new Error(`${cmd} ${args.join(" ")} failed with exit code ${code}`)
        );
      }
    });
  });
}

/**
 * Parses the contents of a `.gitmodules` file into an array of submodule
 * entries.
 *
 * The `.gitmodules` file is an INI-like format with repeated sections like:
 *
 *   [submodule "notes"]
 *     path = imports/notes
 *     url = https://github.com/George-Madeley/Notes.git
 *     branch = main
 *
 * @param contents - Full text contents of `.gitmodules`
 * @returns Parsed submodule list (only entries with both `path` and `url` are
 * returned)
 */
function parseGitmodules(contents: string): Submodule[] {
  const lines = contents.split(/\r?\n/);

  const modules: Submodule[] = [];
  let current: Partial<Submodule> & { name?: string } = {};

  /**
   * Pushes the current submodule section into the result list, if it is
   * complete, then resets the accumulator for the next section.
   */
  const flush = () => {
    if (current.name && current.subPath && current.url) {
      modules.push({
        name: current.name,
        subPath: current.subPath,
        url: current.url,
        branch: current.branch,
      });
    }
    current = {};
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    // Ignore blank lines and comment lines
    if (!line || line.startsWith("#") || line.startsWith(";")) continue;

    // Detect a new submodule section header
    const headerMatch = line.match(/^\[submodule\s+"(.+)"\]$/);
    if (headerMatch) {
      flush();
      current.name = headerMatch[1];
      continue;
    }

    // Parse simple key/value lines: "key = value"
    const kvMatch = line.match(/^([A-Za-z0-9._-]+)\s*=\s*(.+)$/);
    if (!kvMatch) continue;

    const key = kvMatch[1];
    const value = kvMatch[2];

    if (key === "path") current.subPath = value;
    else if (key === "url") current.url = value;
    else if (key === "branch") current.branch = value;
  }

  flush();
  return modules;
}

/**
 * Clones a single submodule entry to its intended destination.
 *
 * Behavior:
 * - If destination does not exist: clone.
 * - If destination exists and is non-empty: skip (assume already populated).
 * - If destination exists but is empty: clone into it.
 *
 * @param repoRoot - Root directory that contains `.gitmodules` (usually
 * process.cwd())
 * @param m - Submodule metadata (path/url/optional branch)
 */
async function cloneOne(repoRoot: string, m: Submodule) {
  const dest = path.resolve(repoRoot, m.subPath);

  if (existsSync(dest)) {
    // If the directory exists but is empty, we should still clone into it.
    // Filter out ".git" just in case something created it (or a partial clone
    // left it).
    const entries = readdirSync(dest, { withFileTypes: true }).filter(
      (e) => e.name !== ".git"
    );

    if (entries.length === 0) {
      console.log(`[submodules] exists but empty, will clone: ${m.subPath}`);
      // continue to clone
    } else {
      // If the directory exists and has content, assume it was already populated (or vendored).
      console.log(`[submodules] exists, skipping: ${m.subPath}`);
      return;
    }
  }

  // Ensure parent directory exists before cloning
  mkdirSync(path.dirname(dest), { recursive: true });

  // Shallow clone for speed; respects optional branch from `.gitmodules`
  const args = ["clone", "--depth", "1"];
  if (m.branch) args.push("--branch", m.branch);
  args.push(m.url, dest);

  console.log(
    `[submodules] cloning ${m.url} -> ${m.subPath}${
      m.branch ? ` (branch ${m.branch})` : ""
    }`
  );

  await run("git", args);
}

/**
 * Clones all submodules defined in a `.gitmodules` file located at
 * `gitmodulesPath`.
 *
 * If `recursive` is enabled:
 * - after cloning each submodule, checks whether it contains its own
 *   `.gitmodules`
 * - if so, repeats the process from that submodule directory
 *
 * @param repoRoot - Directory considered as the root for interpreting submodule
 * paths
 * @param gitmodulesPath - Path to the `.gitmodules` file to parse
 * @param recursive - Whether to also clone nested submodules
 */
async function cloneFromGitmodules(
  repoRoot: string,
  gitmodulesPath: string,
  recursive: boolean
) {
  if (!existsSync(gitmodulesPath)) {
    console.log(
      `[submodules] no .gitmodules at ${gitmodulesPath}; nothing to do`
    );
    return;
  }

  const contents = await readFile(gitmodulesPath, "utf8");
  const modules = parseGitmodules(contents);

  if (modules.length === 0) {
    console.log(`[submodules] no submodules found in ${gitmodulesPath}`);
    return;
  }

  for (const m of modules) {
    await cloneOne(repoRoot, m);

    if (recursive) {
      const nestedRoot = path.resolve(repoRoot, m.subPath);
      const nestedGitmodules = path.join(nestedRoot, ".gitmodules");
      if (existsSync(nestedGitmodules)) {
        await cloneFromGitmodules(nestedRoot, nestedGitmodules, recursive);
      }
    }
  }
}

/**
 * Entrypoint:
 * - Uses the current working directory as the repo root
 * - Looks for `.gitmodules` in the repo root
 * - Enables recursion if `--recursive` is passed
 */
async function main() {
  const repoRoot = process.cwd();
  const gitmodulesPath = path.resolve(repoRoot, ".gitmodules");
  const recursive = process.argv.includes("--recursive");

  await cloneFromGitmodules(repoRoot, gitmodulesPath, recursive);
}

// Execute the script and ensure non-zero exit code on error (important for
// CI/Docker builds)
main().catch((err) => {
  console.error(err);
  process.exit(1);
});
