import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  createProject,
  runHook,
  tempDirPerTest,
  writeJson,
} from "../tests/utils/project.ts";

/** The current test's temporary folder. */
const temp = tempDirPerTest();

describe("check-setup", () => {
  it("reports problems as a system message and context", () => {
    /** A consumer project with the forest-ui submodule. */
    const { project, pluginRoot } = createProject(temp());
    writeJson(join(project, "package.json"), {});
    /** Result of running the hook. */
    const result = runHook("check-setup.ts", {}, pluginRoot, project);
    expect(result.status).toBe(0);
    /** The hook's JSON output. */
    const output = JSON.parse(result.stdout);
    expect(output.systemMessage).toContain("run /forest-ui:init");
    expect(output.hookSpecificOutput.hookEventName).toBe("SessionStart");
    expect(output.hookSpecificOutput.additionalContext).toContain(
      "check the matching forest-ui plugin skill's reference"
    );
    expect(output.hookSpecificOutput.additionalContext).toContain(
      output.systemMessage
    );
  });
  it("only reminds Claude of the libraries when all is well", () => {
    /** A consumer project with the forest-ui submodule. */
    const { project, root, pluginRoot } = createProject(temp());
    writeJson(join(project, "package.json"), {});
    /** The generated reference folder. */
    const references = join(pluginRoot, "skills", "forest-ui", "references");
    mkdirSync(references, { recursive: true });
    writeFileSync(join(references, "index.md"), "");
    writeJson(join(root, "packages", "forest-ui", "package.json"), {});
    /** The hook's JSON output. */
    const output = JSON.parse(
      runHook("check-setup.ts", {}, pluginRoot, project).stdout
    );
    expect(output.systemMessage).toBeUndefined();
    expect(output.hookSpecificOutput).toEqual({
      hookEventName: "SessionStart",
      additionalContext: expect.stringMatching(
        /^This project uses @forest\/ui\. Before writing new UI code/
      ),
    });
  });
});
