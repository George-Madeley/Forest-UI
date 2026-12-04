import { describe, expect, it } from "vitest";

import geoMapZoomControlClasses, {
  geoMapZoomControlName,
  getGeoMapZoomControlUtilityClass,
} from "./geoMapZoomControlClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("geoMapZoomControlClasses", () => {
  it("names the theme component", () => {
    expect(geoMapZoomControlName).toBe("ForestGeoMapZoomControl");
  });

  it("has a class for every slot and state", () => {
    expect(geoMapZoomControlClasses).toEqual({
      root: "ForestGeoMapZoomControl-root",
      button: "ForestGeoMapZoomControl-button",
    });
  });

  it("builds the class for a slot", () => {
    expect(getGeoMapZoomControlUtilityClass("root")).toBe(
      "ForestGeoMapZoomControl-root"
    );
  });
});
