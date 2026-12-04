import { describe, expect, it } from "vitest";

import geoMapDownloadControlClasses, {
  geoMapDownloadControlName,
  getGeoMapDownloadControlUtilityClass,
} from "./geoMapDownloadControlClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("geoMapDownloadControlClasses", () => {
  it("names the theme component", () => {
    expect(geoMapDownloadControlName).toBe("ForestGeoMapDownloadControl");
  });

  it("has a class for every slot and state", () => {
    expect(geoMapDownloadControlClasses).toEqual({
      root: "ForestGeoMapDownloadControl-root",
      button: "ForestGeoMapDownloadControl-button",
      panel: "ForestGeoMapDownloadControl-panel",
    });
  });

  it("builds the class for a slot", () => {
    expect(getGeoMapDownloadControlUtilityClass("root")).toBe(
      "ForestGeoMapDownloadControl-root"
    );
  });
});
