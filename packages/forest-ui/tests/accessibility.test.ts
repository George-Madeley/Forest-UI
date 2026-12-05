import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

/** The library's components folder. */
const components = path.join(import.meta.dirname, "../src/components");

/** Component files: PascalCase `.tsx` files that aren't tests. */
const componentFiles = fs
  .readdirSync(components, { recursive: true, encoding: "utf8" })
  .filter((file) => /(^|\/)[A-Z][^/]*(?<!\.test)\.tsx$/.test(file))
  .sort();

describe("accessibility tests", () => {
  it("finds the component files", () => {
    expect(componentFiles.length).toBeGreaterThan(0);
  });

  it.each(componentFiles)("%s is checked with axe in its test", (file) => {
    /** The component's test file, next to it. */
    const testFile = path.join(components, file.replace(/\.tsx$/, ".test.tsx"));

    expect(
      fs.existsSync(testFile) &&
        fs.readFileSync(testFile, "utf8").includes("expectNoA11yViolations("),
      `${path.relative(process.cwd(), testFile)} should call expectNoA11yViolations`
    ).toBe(true);
  });
});
