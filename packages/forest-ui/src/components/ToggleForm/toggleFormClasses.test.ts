import { describe, expect, it } from "vitest";

import toggleFormClasses, {
  getToggleFormUtilityClass,
  toggleFormName,
} from "./toggleFormClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("toggleFormClasses", () => {
  it("names the theme component", () => {
    expect(toggleFormName).toBe("ForestToggleForm");
  });

  it("has a class for every slot and state", () => {
    expect(toggleFormClasses).toEqual({
      root: "ForestToggleForm-root",
      collapse: "ForestToggleForm-collapse",
      content: "ForestToggleForm-content",
      standard: "ForestToggleForm-standard",
      outlined: "ForestToggleForm-outlined",
      sectioned: "ForestToggleForm-sectioned",
    });
  });

  it("builds the class for a slot", () => {
    expect(getToggleFormUtilityClass("root")).toBe("ForestToggleForm-root");
  });
});
