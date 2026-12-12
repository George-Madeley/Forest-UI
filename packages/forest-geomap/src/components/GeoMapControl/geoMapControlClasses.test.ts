import { describe, expect, it } from "vitest";

import geoMapControlClasses, {
  geoMapControlName,
  getGeoMapControlUtilityClass,
} from "./geoMapControlClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("geoMapControlClasses", () => {
  it("names the theme component", () => {
    expect(geoMapControlName).toBe("ForestGeoMapControl");
  });

  it("has a class for every slot and state", () => {
    expect(geoMapControlClasses).toEqual({
      root: "ForestGeoMapControl-root",
    });
  });

  it("builds the class for a slot", () => {
    expect(getGeoMapControlUtilityClass("root")).toBe(
      "ForestGeoMapControl-root"
    );
  });
});
