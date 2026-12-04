import { describe, expect, it } from "vitest";

import geoMapCoordinatesClasses, {
  geoMapCoordinatesName,
  getGeoMapCoordinatesUtilityClass,
} from "./geoMapCoordinatesClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("geoMapCoordinatesClasses", () => {
  it("names the theme component", () => {
    expect(geoMapCoordinatesName).toBe("ForestGeoMapCoordinates");
  });

  it("has a class for every slot and state", () => {
    expect(geoMapCoordinatesClasses).toEqual({
      root: "ForestGeoMapCoordinates-root",
      position: "ForestGeoMapCoordinates-position",
      zoom: "ForestGeoMapCoordinates-zoom",
    });
  });

  it("builds the class for a slot", () => {
    expect(getGeoMapCoordinatesUtilityClass("root")).toBe(
      "ForestGeoMapCoordinates-root"
    );
  });
});
