import { format } from "prettier";
import { describe, expect, it } from "vitest";

import config from "./index.ts";

describe("prettier config", () => {
  it("formats with double quotes, ES5 commas and LF", async () => {
    expect(
      await format("const a = {b: 'c',\r\n d: 1}", {
        ...config,
        parser: "typescript",
      })
    ).toBe('const a = { b: "c", d: 1 };\n');
  });
});
