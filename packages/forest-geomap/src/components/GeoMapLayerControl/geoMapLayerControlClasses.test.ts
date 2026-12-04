import { describe, expect, it } from "vitest";

import geoMapLayerControlClasses, {
  geoMapLayerControlName,
  getGeoMapLayerControlUtilityClass,
} from "./geoMapLayerControlClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("geoMapLayerControlClasses", () => {
  it("names the theme component", () => {
    expect(geoMapLayerControlName).toBe("ForestGeoMapLayerControl");
  });

  it("has a class for every slot and state", () => {
    expect(geoMapLayerControlClasses).toEqual({
      root: "ForestGeoMapLayerControl-root",
      button: "ForestGeoMapLayerControl-button",
      menu: "ForestGeoMapLayerControl-menu",
    });
  });

  it("builds the class for a slot", () => {
    expect(getGeoMapLayerControlUtilityClass("root")).toBe(
      "ForestGeoMapLayerControl-root"
    );
  });
});
