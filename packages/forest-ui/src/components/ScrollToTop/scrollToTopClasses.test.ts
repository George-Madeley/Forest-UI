import { describe, expect, it } from "vitest";

import scrollToTopClasses, {
  getScrollToTopUtilityClass,
  scrollToTopName,
} from "./scrollToTopClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("scrollToTopClasses", () => {
  it("names the theme component", () => {
    expect(scrollToTopName).toBe("ForestScrollToTop");
  });

  it("has a class for every slot and state", () => {
    expect(scrollToTopClasses).toEqual({
      root: "ForestScrollToTop-root",
    });
  });

  it("builds the class for a slot", () => {
    expect(getScrollToTopUtilityClass("root")).toBe("ForestScrollToTop-root");
  });
});
