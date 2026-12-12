import { existsSync } from "node:fs";

import { describe, expect, it } from "vitest";

import forestVitest, { setupFile } from "./index.ts";

describe("forestVitest", () => {
  it("runs in jsdom with the shared setup first", () => {
    expect(existsSync(setupFile)).toBe(true);
    expect(forestVitest({ setupFiles: ["./setup.ts"] }).test).toMatchObject({
      environment: "jsdom",
      setupFiles: [setupFile, "./setup.ts"],
    });
  });
});
