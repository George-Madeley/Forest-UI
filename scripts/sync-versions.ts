/**
 * @packageDocumentation
 *
 * Synchronises the `version` field of the root `package.json` and every Yarn
 * workspace `package.json`, and of every Claude Code plugin manifest
 * (`.claude-plugin/plugin.json` in a package), to a single version number.
 *
 * Intended to be run by `semantic-release` (via `@semantic-release/exec`)
 * during the `prepare` step, because `@semantic-release/npm` only updates one
 * `package.json`. Internal dependencies that use the `workspace:` protocol are
 * also rewritten to `workspace:^<version>` so all packages stay in lockstep.
 *
 * @example
 * ```bash
 * ts-node ./scripts/sync-versions 1.2.3
 * ```
 *
 * @remarks
 * Run `yarn` afterwards to refresh `yarn.lock`, and make sure `yarn.lock` and
 * the workspace `package.json` files are listed in the `@semantic-release/git`
 * assets so the changes are committed.
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

import { globSync } from "glob";
import type { PackageJson } from "type-fest";

/**
 * The dependency fields that are scanned for `workspace:` references.
 */
const DEPENDENCY_FIELDS = [
  "dependencies",
  "devDependencies",
  "peerDependencies",
  "optionalDependencies",
] as const;

/**
 * The version to apply, taken from the first CLI argument
 * (e.g. `ts-node ./scripts/sync-versions 1.2.3`).
 */
const version: string | undefined = process.argv[2];
if (!version) {
  console.error("Missing version argument");
  process.exit(1);
}

/** Absolute path to the root `package.json`. */
const rootPkgPath: string = path.resolve("package.json");

/** Parsed contents of the root `package.json`. */
const rootPkg: PackageJson = JSON.parse(fs.readFileSync(rootPkgPath, "utf8"));

/**
 * Workspace glob patterns declared in the root `package.json`, supporting
 * both the array form and the `{ packages: [...] }` form.
 */
const workspacePatterns: string[] = Array.isArray(rootPkg.workspaces)
  ? rootPkg.workspaces
  : (rootPkg.workspaces?.packages ?? []);

/**
 * Absolute paths of every `package.json` to update. A `Set` is used so a file
 * matched more than once is only written once.
 */
const packageJsonPaths = new Set<string>([rootPkgPath]);

for (const pattern of workspacePatterns) {
  for (const dir of globSync(pattern, { nodir: false })) {
    /** Path to the candidate workspace's `package.json`. */
    const pkgPath: string = path.join(dir, "package.json");
    if (fs.existsSync(pkgPath)) packageJsonPaths.add(path.resolve(pkgPath));
  }
}

for (const pkgPath of packageJsonPaths) {
  /** Parsed contents of the `package.json` currently being updated. */
  const pkg: PackageJson = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  pkg.version = version;

  // Keep internal workspace dependencies in lockstep with the new version.
  for (const field of DEPENDENCY_FIELDS) {
    /** The dependency map for the current field, if present. */
    const deps = pkg[field];
    if (!deps) continue;
    for (const depName of Object.keys(deps)) {
      if (deps[depName]?.startsWith("workspace:")) {
        deps[depName] = `workspace:^${version}`;
      }
    }
  }

  fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);
  console.log(`Updated ${pkgPath} -> ${version}`);
}

// Claude Code plugin manifests carry their own `version`.
for (const manifestPath of globSync("packages/*/.claude-plugin/plugin.json")) {
  const manifest: { version?: string } = JSON.parse(
    fs.readFileSync(manifestPath, "utf8")
  );
  manifest.version = version;
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Updated ${path.resolve(manifestPath)} -> ${version}`);
}
