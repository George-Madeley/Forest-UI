import { describe, expect, it } from "vitest";

import type { ForestUiInstall } from "./locate.ts";
import { protectedEditReason } from "./paths.ts";

/** The forest-ui repo as the project's submodule. */
const submodule: ForestUiInstall = {
  kind: "submodule",
  packages: { "@forest/ui": "/app/imports/forest-ui/packages/forest-ui" },
  protectedDirs: ["/app/imports/forest-ui"],
  repoRoot: "/app/imports/forest-ui",
};

/** The libraries as npm packages. */
const npm: ForestUiInstall = {
  kind: "npm",
  packages: { "@forest/ui": "/app/node_modules/@forest/ui" },
  protectedDirs: [
    "/app/node_modules/@forest/ui",
    "/app/node_modules/@forest/ui-claude",
  ],
};

describe("protectedEditReason", () => {
  it("blocks edits inside the submodule", () => {
    expect(
      protectedEditReason(
        "/app/imports/forest-ui/packages/forest-ui/src/index.ts",
        "/app",
        submodule
      )
    ).toContain(
      "imports/forest-ui/packages/forest-ui/src/index.ts is in the forest-ui submodule"
    );
  });

  it("blocks edits inside the installed packages", () => {
    expect(
      protectedEditReason(
        "node_modules/@forest/ui-claude/skills/forest-ui/SKILL.md",
        "/app",
        npm
      )
    ).toContain("is in an installed @forest package");
  });

  it("resolves relative paths against the project", () => {
    expect(
      protectedEditReason("imports/forest-ui/README.md", "/app", submodule)
    ).not.toBeNull();
  });

  it("allows edits outside them", () => {
    expect(
      protectedEditReason("/app/src/App.tsx", "/app", submodule)
    ).toBeNull();
    expect(
      protectedEditReason("/app/imports/forest-ui-notes.md", "/app", submodule)
    ).toBeNull();
    expect(
      protectedEditReason("/app/node_modules/@forest/uix/a.js", "/app", npm)
    ).toBeNull();
  });
});
