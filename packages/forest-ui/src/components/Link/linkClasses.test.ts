import { describe, expect, it } from "vitest";

import linkClasses, { getLinkUtilityClass, linkName } from "./linkClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("linkClasses", () => {
  it("names the theme component", () => {
    expect(linkName).toBe("ForestLink");
  });

  it("has a class for every slot and state", () => {
    expect(linkClasses).toEqual({
      root: "ForestLink-root",
    });
  });

  it("builds the class for a slot", () => {
    expect(getLinkUtilityClass("root")).toBe("ForestLink-root");
  });
});
