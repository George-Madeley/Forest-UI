import { describe, expect, it } from "vitest";

import geoMapHandleClasses, {
  geoMapHandleName,
  getGeoMapHandleUtilityClass,
} from "./geoMapHandleClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("geoMapHandleClasses", () => {
  it("names the theme component", () => {
    expect(geoMapHandleName).toBe("ForestGeoMapHandle");
  });

  it("has a class for every slot and state", () => {
    expect(geoMapHandleClasses).toEqual({
      root: "ForestGeoMapHandle-root",
      midpoint: "ForestGeoMapHandle-midpoint",
      selected: "Mui-selected",
    });
  });

  it("builds the class for a slot", () => {
    expect(getGeoMapHandleUtilityClass("root")).toBe("ForestGeoMapHandle-root");
  });
});
