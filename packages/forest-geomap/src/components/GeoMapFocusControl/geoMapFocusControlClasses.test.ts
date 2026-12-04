import { describe, expect, it } from "vitest";

import geoMapFocusControlClasses, {
  geoMapFocusControlName,
  getGeoMapFocusControlUtilityClass,
} from "./geoMapFocusControlClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("geoMapFocusControlClasses", () => {
  it("names the theme component", () => {
    expect(geoMapFocusControlName).toBe("ForestGeoMapFocusControl");
  });

  it("has a class for every slot and state", () => {
    expect(geoMapFocusControlClasses).toEqual({
      root: "ForestGeoMapFocusControl-root",
      button: "ForestGeoMapFocusControl-button",
      focused: "Mui-focused",
    });
  });

  it("builds the class for a slot", () => {
    expect(getGeoMapFocusControlUtilityClass("root")).toBe(
      "ForestGeoMapFocusControl-root"
    );
  });

  it("uses MUI's global class for the focused state", () => {
    expect(getGeoMapFocusControlUtilityClass("focused")).toBe("Mui-focused");
  });
});
