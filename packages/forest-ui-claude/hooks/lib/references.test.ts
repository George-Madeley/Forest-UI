import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  createNpmProject,
  createProject,
  submoduleInstall,
  tempDirPerTest,
} from "../../tests/utils/project.ts";
import { locateForestUi } from "./locate.ts";
import { checkReferences } from "./references.ts";

/** The current test's temporary folder. */
const temp = tempDirPerTest();

describe("checkReferences", () => {
  /** Makes `dir` a git repository with one commit, and returns its hash. */
  function commit(dir: string): string {
    /** Runs git in `dir` and returns its trimmed output. */
    const git = (...args: string[]) =>
      execFileSync(
        "git",
        [
          "-C",
          dir,
          "-c",
          "user.name=test",
          "-c",
          "user.email=test@example.com",
          ...args,
        ],
        { encoding: "utf8" }
      ).trim();
    git("init", "-q");
    git("commit", "-q", "--allow-empty", "-m", "test");
    return git("rev-parse", "HEAD");
  }

  /** Writes the generated reference with the given source commit. */
  function writeReferences(pluginRoot: string, source?: string): void {
    /** The generated reference folder. */
    const references = join(pluginRoot, "skills", "forest-ui", "references");
    mkdirSync(references, { recursive: true });
    writeFileSync(join(references, "index.md"), "# @forest/ui reference\n");
    if (source) writeFileSync(join(references, ".source"), `${source}\n`);
  }

  it("asks for /forest-ui:init when the reference is missing", () => {
    /** A consumer project with the forest-ui submodule. */
    const { root, pluginRoot } = createProject(temp());
    expect(checkReferences(pluginRoot, submoduleInstall(root))).toEqual([
      "The forest-ui API reference hasn't been generated: run /forest-ui:init.",
    ]);
  });

  it("reports nothing when generated from the current commit", () => {
    /** A consumer project with the forest-ui submodule. */
    const { root, pluginRoot } = createProject(temp());
    writeReferences(pluginRoot, commit(root));
    expect(checkReferences(pluginRoot, submoduleInstall(root))).toEqual([]);
  });

  it("asks to regenerate when generated from another commit", () => {
    /** A consumer project with the forest-ui submodule. */
    const { root, pluginRoot } = createProject(temp());
    commit(root);
    writeReferences(pluginRoot, "0".repeat(40));
    expect(checkReferences(pluginRoot, submoduleInstall(root))).toEqual([
      "The forest-ui API reference was generated from another forest-ui version: run /forest-ui:init again.",
    ]);
  });

  it("asks to reinstall an npm package without a reference", () => {
    /** A consumer project with the npm packages. */
    const { project, pluginRoot } = createNpmProject(temp());
    expect(checkReferences(pluginRoot, locateForestUi(project)!)).toEqual([
      "The @forest/ui-claude package has no API reference: reinstall it.",
    ]);
  });

  it("trusts the reference an npm package ships", () => {
    /** A consumer project with the npm packages. */
    const { project, pluginRoot } = createNpmProject(temp());
    writeReferences(pluginRoot, "0".repeat(40));
    expect(checkReferences(pluginRoot, locateForestUi(project)!)).toEqual([]);
  });

  it("can't tell without a source commit or a git checkout", () => {
    /** A consumer project with the forest-ui submodule. */
    const { root, pluginRoot } = createProject(temp());
    writeReferences(pluginRoot);
    expect(checkReferences(pluginRoot, submoduleInstall(root))).toEqual([]);
    writeReferences(pluginRoot, "0".repeat(40));
    expect(
      checkReferences(pluginRoot, submoduleInstall(join(temp(), "not-a-repo")))
    ).toEqual([]);
  });
});
