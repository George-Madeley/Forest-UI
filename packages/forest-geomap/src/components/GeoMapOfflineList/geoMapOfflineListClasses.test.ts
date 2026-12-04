import { describe, expect, it } from "vitest";

import geoMapOfflineListClasses, {
  geoMapOfflineListName,
  getGeoMapOfflineListUtilityClass,
} from "./geoMapOfflineListClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("geoMapOfflineListClasses", () => {
  it("names the theme component", () => {
    expect(geoMapOfflineListName).toBe("ForestGeoMapOfflineList");
  });

  it("has a class for every slot and state", () => {
    expect(geoMapOfflineListClasses).toEqual({
      root: "ForestGeoMapOfflineList-root",
      item: "ForestGeoMapOfflineList-item",
      empty: "ForestGeoMapOfflineList-empty",
      storage: "ForestGeoMapOfflineList-storage",
    });
  });

  it("builds the class for a slot", () => {
    expect(getGeoMapOfflineListUtilityClass("root")).toBe(
      "ForestGeoMapOfflineList-root"
    );
  });
});
