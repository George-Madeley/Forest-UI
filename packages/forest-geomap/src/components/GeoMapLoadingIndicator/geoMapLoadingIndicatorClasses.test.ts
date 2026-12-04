import { describe, expect, it } from "vitest";

import geoMapLoadingIndicatorClasses, {
  geoMapLoadingIndicatorName,
  getGeoMapLoadingIndicatorUtilityClass,
} from "./geoMapLoadingIndicatorClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("geoMapLoadingIndicatorClasses", () => {
  it("names the theme component", () => {
    expect(geoMapLoadingIndicatorName).toBe("ForestGeoMapLoadingIndicator");
  });

  it("has a class for every slot and state", () => {
    expect(geoMapLoadingIndicatorClasses).toEqual({
      root: "ForestGeoMapLoadingIndicator-root",
      positionTop: "ForestGeoMapLoadingIndicator-positionTop",
      positionBottom: "ForestGeoMapLoadingIndicator-positionBottom",
    });
  });

  it("builds the class for a slot", () => {
    expect(getGeoMapLoadingIndicatorUtilityClass("root")).toBe(
      "ForestGeoMapLoadingIndicator-root"
    );
  });
});
