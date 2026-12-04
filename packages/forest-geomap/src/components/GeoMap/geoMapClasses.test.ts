import { describe, expect, it } from "vitest";

import geoMapClasses, {
  geoMapName,
  getGeoMapUtilityClass,
} from "./geoMapClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("geoMapClasses", () => {
  it("names the theme component", () => {
    expect(geoMapName).toBe("ForestGeoMap");
  });

  it("has a class for every slot and state", () => {
    expect(geoMapClasses).toEqual({
      root: "ForestGeoMap-root",
      map: "ForestGeoMap-map",
      focused: "Mui-focused",
      drawing: "ForestGeoMap-drawing",
      handle: "ForestGeoMap-handle",
      handleMidpoint: "ForestGeoMap-handleMidpoint",
      handleSelected: "ForestGeoMap-handleSelected",
    });
  });

  it("builds the class for a slot", () => {
    expect(getGeoMapUtilityClass("root")).toBe("ForestGeoMap-root");
  });

  it("uses MUI's global class for the focused state", () => {
    expect(getGeoMapUtilityClass("focused")).toBe("Mui-focused");
  });
});
