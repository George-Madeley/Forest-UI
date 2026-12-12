import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

/** The library's source folder. */
const src = path.join(import.meta.dirname, "../src");

/** The theme augmentation entry that consumers load for every component. */
const augmentation = fs.readFileSync(
  path.join(src, "themeCssVarsAugmentation.d.ts"),
  "utf8"
);

/** Every component's `*Overrides.d.ts`, without its extension. */
const overrideFiles = fs
  .readdirSync(path.join(src, "components"), {
    recursive: true,
    encoding: "utf8",
  })
  .filter((file) => file.endsWith("Overrides.d.ts"))
  .map((file) => file.replace(/\.d\.ts$/, ""))
  .sort();

describe("theme augmentation", () => {
  it("finds the overrides files", () => {
    expect(overrideFiles.length).toBeGreaterThan(0);
  });

  it.each(overrideFiles)("imports %s", (file) => {
    expect(augmentation).toContain(`"./components/${file}"`);
  });
});
