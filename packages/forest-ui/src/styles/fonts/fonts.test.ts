import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import packageJson from "../../../package.json";

/** Reads a source file of this folder or its parent. */
const read = (file: string) =>
  fs.readFileSync(path.join(import.meta.dirname, file), "utf8");

describe("styles/fonts", () => {
  it("loads Roboto in the weights of MUI's default theme", () => {
    for (const weight of [300, 400, 500, 700]) {
      expect(read("index.ts")).toContain(
        `import "@fontsource/roboto/${weight}.css";`
      );
    }
  });

  it("is kept as a side effect and left out of the styles barrel", () => {
    expect(packageJson.sideEffects).toContain("**/fonts/index.*");
    expect(read("../index.ts")).not.toContain("fonts");
  });

  it("declares @fontsource/roboto as an optional peer", () => {
    expect(packageJson.peerDependencies).toHaveProperty("@fontsource/roboto");
    expect(packageJson.peerDependenciesMeta["@fontsource/roboto"]).toEqual({
      optional: true,
    });
  });
});
