import { describe, expect, it } from "vitest";

import responsiveButtonClasses, {
  getResponsiveButtonUtilityClass,
  responsiveButtonName,
} from "./responsiveButtonClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("responsiveButtonClasses", () => {
  it("names the theme component", () => {
    expect(responsiveButtonName).toBe("ForestResponsiveButton");
  });

  it("has a class for every slot and state", () => {
    expect(responsiveButtonClasses).toEqual({
      root: "ForestResponsiveButton-root",
      tooltip: "ForestResponsiveButton-tooltip",
      icon: "ForestResponsiveButton-icon",
      neutral: "ForestResponsiveButton-neutral",
    });
  });

  it("builds the class for a slot", () => {
    expect(getResponsiveButtonUtilityClass("root")).toBe(
      "ForestResponsiveButton-root"
    );
  });
});
