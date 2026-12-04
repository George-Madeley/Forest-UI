import { describe, expect, it } from "vitest";

import { satisfies } from "./semver.ts";

describe("satisfies", () => {
  it.each<[version: string, range: string, expected: boolean]>([
    ["19.2.1", "^19.1", true],
    ["19.0.0", "^19.1", false],
    ["20.0.0", "^19.1", false],
    ["9.4.2", "^9.4.0", true],
    ["0.2.5", "^0.2.3", true],
    ["0.3.0", "^0.2.3", false],
    ["5.1.0", "^5", true],
    ["6.0.0", "^5", false],
    ["1.2.9", "~1.2.3", true],
    ["1.3.0", "~1.2.3", false],
    ["1.9.0", "~1", true],
    ["18.3.1", "^18.3 || ^19.1", true],
    ["17.0.0", "^18.3 || ^19.1", false],
    ["2.0.0", ">=1.5 <3", true],
    ["3.0.0", ">=1.5 <3", false],
    ["1.4.0", ">1.4", false],
    ["1.4.0", "<=1.4", true],
    ["8.1.0", "8.x", true],
    ["9.0.0", "8.x", false],
    ["8.1.0", "8.1.0", true],
    ["8.1.1", "=8.1.0", false],
    ["1.0.0", "*", true],
    ["19.1.0-rc.1", "^19.1", true],
  ])("%s in %s is %s", (version, range, expected) => {
    expect(satisfies(version, range)).toBe(expected);
  });
});
