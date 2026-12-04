import { describe, expect, it } from "vitest";

import { forestUiRoot, protectedEditReason } from "./paths.ts";

describe("forestUiRoot", () => {
  it("is two folders above the plugin", () => {
    expect(
      forestUiRoot("/app/imports/forest-ui/packages/forest-ui-claude")
    ).toBe("/app/imports/forest-ui");
  });
});

describe("protectedEditReason", () => {
  it("blocks edits inside the submodule from a consumer project", () => {
    expect(
      protectedEditReason(
        "/app/imports/forest-ui/packages/forest-ui/src/index.ts",
        "/app",
        "/app/imports/forest-ui"
      )
    ).toContain(
      "imports/forest-ui/packages/forest-ui/src/index.ts is in the forest-ui submodule"
    );
  });

  it("resolves relative paths against the project", () => {
    expect(
      protectedEditReason(
        "imports/forest-ui/README.md",
        "/app",
        "/app/imports/forest-ui"
      )
    ).not.toBeNull();
  });

  it("allows edits outside the submodule", () => {
    expect(
      protectedEditReason("/app/src/App.tsx", "/app", "/app/imports/forest-ui")
    ).toBeNull();
    expect(
      protectedEditReason(
        "/app/imports/forest-ui-notes.md",
        "/app",
        "/app/imports/forest-ui"
      )
    ).toBeNull();
  });

  it("allows every edit when the project is the forest-ui repo", () => {
    expect(
      protectedEditReason(
        "/forest-ui/packages/forest-ui/src/index.ts",
        "/forest-ui",
        "/forest-ui"
      )
    ).toBeNull();
    expect(
      protectedEditReason(
        "src/index.ts",
        "/forest-ui/packages/forest-ui",
        "/forest-ui"
      )
    ).toBeNull();
  });
});
