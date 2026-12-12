import { describe, expect, it } from "vitest";

import chipsFieldClasses, {
  chipsFieldName,
  getChipsFieldUtilityClass,
} from "./chipsFieldClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("chipsFieldClasses", () => {
  it("names the theme component", () => {
    expect(chipsFieldName).toBe("ForestChipsField");
  });

  it("has a class for every slot and state", () => {
    expect(chipsFieldClasses).toEqual({
      root: "ForestChipsField-root",
      chip: "ForestChipsField-chip",
    });
  });

  it("builds the class for a slot", () => {
    expect(getChipsFieldUtilityClass("chip")).toBe("ForestChipsField-chip");
  });
});
