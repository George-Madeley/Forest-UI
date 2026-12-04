import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  createNpmProject,
  createProject,
  runHook,
  tempDirPerTest,
} from "../tests/utils/project.ts";

/** The current test's temporary folder. */
const temp = tempDirPerTest();

describe("protect-submodule", () => {
  it("blocks an edit in the submodule with exit code 2", () => {
    /** A consumer project with the forest-ui submodule. */
    const { project, root, pluginRoot } = createProject(temp());
    /** Result of editing a file in the submodule. */
    const blocked = runHook(
      "protect-submodule.ts",
      { tool_input: { file_path: join(root, "README.md") } },
      pluginRoot,
      project
    );
    expect(blocked.status).toBe(2);
    expect(blocked.stderr).toContain(
      "Blocked: imports/forest-ui/README.md is in the forest-ui submodule"
    );

    /** Result of editing a file of the project. */
    const allowed = runHook(
      "protect-submodule.ts",
      { tool_input: { file_path: join(project, "src", "App.tsx") } },
      pluginRoot,
      project
    );
    expect(allowed.status).toBe(0);
  });

  it("blocks an edit in an installed @forest package", () => {
    /** A consumer project with the npm packages. */
    const { project, ui, pluginRoot } = createNpmProject(temp());
    /** Result of editing a file of the installed package. */
    const blocked = runHook(
      "protect-submodule.ts",
      { tool_input: { file_path: join(ui, "package.json") } },
      pluginRoot,
      project
    );
    expect(blocked.status).toBe(2);
    expect(blocked.stderr).toContain("is in an installed @forest package");
  });
});
