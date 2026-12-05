import { describe, expect, it } from "vitest";

import { toTitleCase } from "./strings";

describe("toTitleCase", () => {
  it("capitalises the first letter of every word", () => {
    expect(toTitleCase("hello big world")).toBe("Hello Big World");
  });

  it("leaves the rest of each word unchanged", () => {
    expect(toTitleCase("hELLO mcDonald")).toBe("HELLO McDonald");
  });

  it("keeps the whitespace between words", () => {
    expect(toTitleCase("  a\tb  ")).toBe("  A\tB  ");
  });
});
