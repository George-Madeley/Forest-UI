import { describe, expect, it } from "vitest";

import geoMapFitBoundsControlClasses, {
  geoMapFitBoundsControlName,
  getGeoMapFitBoundsControlUtilityClass,
} from "./geoMapFitBoundsControlClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("geoMapFitBoundsControlClasses", () => {
  it("names the theme component", () => {
    expect(geoMapFitBoundsControlName).toBe("ForestGeoMapFitBoundsControl");
  });

  it("has a class for every slot and state", () => {
    expect(geoMapFitBoundsControlClasses).toEqual({
      root: "ForestGeoMapFitBoundsControl-root",
      button: "ForestGeoMapFitBoundsControl-button",
    });
  });

  it("builds the class for a slot", () => {
    expect(getGeoMapFitBoundsControlUtilityClass("root")).toBe(
      "ForestGeoMapFitBoundsControl-root"
    );
  });
});
