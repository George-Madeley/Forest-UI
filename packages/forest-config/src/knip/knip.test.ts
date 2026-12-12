import { describe, expect, it } from "vitest";

import forestKnip, { defaultIgnore } from "./index.ts";

describe("forestKnip", () => {
  it("checks the app's source and ignores generated code and the submodule", () => {
    expect(forestKnip()).toEqual({
      entry: [],
      project: ["{src,app}/**/*.{ts,tsx}"],
      ignore: defaultIgnore,
      ignoreDependencies: [],
      ignoreExportsUsedInFile: true,
    });
  });

  it("adds the app's own entries, ignores and dependencies", () => {
    const config = forestKnip({
      entry: ["scripts/*.ts"],
      project: ["src/**/*.ts"],
      ignore: ["src/legacy/**"],
      ignoreDependencies: ["buf"],
    });
    expect(config).toMatchObject({
      entry: ["scripts/*.ts"],
      project: ["src/**/*.ts"],
      ignore: [...defaultIgnore, "src/legacy/**"],
      ignoreDependencies: ["buf"],
    });
  });
});
