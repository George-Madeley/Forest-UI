/**
 * Publishes the packages of a release that was made without publishing (the CI workflow's publish input unticked) to
 * npmjs.org.
 *
 * Usage: yarn publish:tag <tag> [--dist-tag <name>] [--dry-run]
 *
 * It checks the tag out into a temporary git worktree, installs, builds and publishes every non-private workspace from
 * there, then removes the worktree. The token comes from NPM_TOKEN, an npm token that can publish. --dry-run packs the
 * packages instead of publishing them. The dist-tag defaults to the tag's prerelease channel (develop for
 * v2.1.0-develop.1), else latest; publishing an older version under latest moves latest back to it.
 *
 * Node runs this file by stripping its types, so it may only use Node built-ins and erasable syntax.
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";

/**
 * Runs a command, printing its output, and throws if it fails.
 * @param cwd - The folder to run it in.
 * @param command - The program.
 * @param args - Its arguments.
 */
function run(cwd: string, command: string, ...args: string[]) {
  console.log(`\n$ ${command} ${args.join(" ")}`);
  execFileSync(command, args, { cwd, stdio: "inherit" });
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    "dist-tag": { type: "string" },
    "dry-run": { type: "boolean", default: false },
  },
});

const [tag] = positionals;

if (!tag || positionals.length > 1) {
  console.error(
    "Usage: yarn publish:tag <tag> [--dist-tag <name>] [--dry-run]"
  );
  process.exit(1);
}

const dryRun = values["dry-run"];

if (!dryRun && !process.env.NPM_TOKEN) {
  console.error(
    "Set NPM_TOKEN to an npm token that can publish the @forest packages."
  );
  process.exit(1);
}

const repoRoot = execFileSync("git", ["rev-parse", "--show-toplevel"], {
  encoding: "utf8",
}).trim();

try {
  execFileSync(
    "git",
    ["rev-parse", "--verify", "--quiet", `refs/tags/${tag}`],
    { cwd: repoRoot }
  );
} catch {
  console.error(
    `There's no tag ${tag}. Run git fetch --tags if it was made by CI.`
  );
  process.exit(1);
}

const distTag =
  values["dist-tag"] ??
  /^v?\d+\.\d+\.\d+-([a-z]+)\./i.exec(tag)?.[1] ??
  "latest";
const worktree = path.join(
  mkdtempSync(path.join(tmpdir(), "forest-ui-publish-")),
  "forest-ui"
);

run(repoRoot, "git", "worktree", "add", "--detach", worktree, tag);

try {
  const yarnrc = path.join(worktree, ".yarnrc.yml");

  if (!readFileSync(yarnrc, "utf8").includes("npmScopes")) {
    throw new Error(
      `${tag} predates publishing to npm: its .yarnrc.yml has no registry for the @forest scope.`
    );
  }

  run(worktree, "yarn", "install", "--immutable");
  run(
    worktree,
    "yarn",
    "workspaces",
    "foreach",
    "-Ap",
    "--topological-dev",
    "--exclude",
    "web",
    "run",
    "build"
  );
  // The plugin package ships the changelog, which its build copied before the release added this version's notes.
  copyFileSync(
    path.join(worktree, "CHANGELOG.md"),
    path.join(worktree, "packages/forest-ui-claude/CHANGELOG.md")
  );

  if (dryRun) {
    run(
      worktree,
      "yarn",
      "workspaces",
      "foreach",
      "-A",
      "--no-private",
      "pack",
      "--dry-run"
    );
  } else {
    run(
      worktree,
      "yarn",
      ...["workspaces", "foreach", "-A", "--no-private", "--topological"],
      ...["npm", "publish", "--tolerate-republish", "--tag", distTag]
    );
  }

  console.log(
    `\n${dryRun ? "Packed" : `Published ${tag} under the ${distTag} tag`}.`
  );
} catch (error) {
  console.error(`\n${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
} finally {
  run(repoRoot, "git", "worktree", "remove", "--force", worktree);
  rmSync(path.dirname(worktree), { recursive: true, force: true });
}
