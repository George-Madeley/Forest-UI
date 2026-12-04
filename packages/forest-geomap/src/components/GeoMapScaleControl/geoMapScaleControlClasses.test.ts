import { describe, expect, it } from "vitest";

import geoMapScaleControlClasses, {
  geoMapScaleControlName,
  getGeoMapScaleControlUtilityClass,
} from "./geoMapScaleControlClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("geoMapScaleControlClasses", () => {
  it("names the theme component", () => {
    expect(geoMapScaleControlName).toBe("ForestGeoMapScaleControl");
  });

  it("has a class for every slot and state", () => {
    expect(geoMapScaleControlClasses).toEqual({
      root: "ForestGeoMapScaleControl-root",
      bar: "ForestGeoMapScaleControl-bar",
    });
  });

  it("builds the class for a slot", () => {
    expect(getGeoMapScaleControlUtilityClass("root")).toBe(
      "ForestGeoMapScaleControl-root"
    );
  });
});
