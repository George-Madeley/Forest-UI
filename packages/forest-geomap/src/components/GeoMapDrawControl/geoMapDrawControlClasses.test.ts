import { describe, expect, it } from "vitest";

import geoMapDrawControlClasses, {
  geoMapDrawControlName,
  getGeoMapDrawControlUtilityClass,
} from "./geoMapDrawControlClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("geoMapDrawControlClasses", () => {
  it("names the theme component", () => {
    expect(geoMapDrawControlName).toBe("ForestGeoMapDrawControl");
  });

  it("has a class for every slot and state", () => {
    expect(geoMapDrawControlClasses).toEqual({
      root: "ForestGeoMapDrawControl-root",
      button: "ForestGeoMapDrawControl-button",
      deleteVertex: "ForestGeoMapDrawControl-deleteVertex",
      clear: "ForestGeoMapDrawControl-clear",
    });
  });

  it("builds the class for a slot", () => {
    expect(getGeoMapDrawControlUtilityClass("root")).toBe(
      "ForestGeoMapDrawControl-root"
    );
  });
});
