import { describe, expect, it } from "vitest";

import themeSwitcherClasses, {
  getThemeSwitcherUtilityClass,
  themeSwitcherName,
} from "./themeSwitcherClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("themeSwitcherClasses", () => {
  it("names the theme component", () => {
    expect(themeSwitcherName).toBe("ForestThemeSwitcher");
  });

  it("has a class for every slot and state", () => {
    expect(themeSwitcherClasses).toEqual({
      root: "ForestThemeSwitcher-root",
    });
  });

  it("builds the class for a slot", () => {
    expect(getThemeSwitcherUtilityClass("root")).toBe(
      "ForestThemeSwitcher-root"
    );
  });
});
