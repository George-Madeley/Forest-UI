import { describe, expect, it } from "vitest";

import placeholderClasses, {
  getPlaceholderUtilityClass,
  placeholderName,
} from "./placeholderClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("placeholderClasses", () => {
  it("names the theme component", () => {
    expect(placeholderName).toBe("ForestPlaceholder");
  });

  it("has a class for every slot and state", () => {
    expect(placeholderClasses).toEqual({
      root: "ForestPlaceholder-root",
    });
  });

  it("builds the class for a slot", () => {
    expect(getPlaceholderUtilityClass("root")).toBe("ForestPlaceholder-root");
  });
});
