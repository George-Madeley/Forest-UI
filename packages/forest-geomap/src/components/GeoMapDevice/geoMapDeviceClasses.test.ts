import { describe, expect, it } from "vitest";

import geoMapDeviceClasses, {
  geoMapDeviceName,
  getGeoMapDeviceUtilityClass,
} from "./geoMapDeviceClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("geoMapDeviceClasses", () => {
  it("names the theme component", () => {
    expect(geoMapDeviceName).toBe("ForestGeoMapDevice");
  });

  it("has a class for every slot and state", () => {
    expect(geoMapDeviceClasses).toEqual({
      root: "ForestGeoMapDevice-root",
      pin: "ForestGeoMapDevice-pin",
      puck: "ForestGeoMapDevice-puck",
      none: "ForestGeoMapDevice-none",
      icon: "ForestGeoMapDevice-icon",
      focused: "Mui-focused",
      accuracy: "ForestGeoMapDevice-accuracy",
      trail: "ForestGeoMapDevice-trail",
    });
  });

  it("builds the class for a slot", () => {
    expect(getGeoMapDeviceUtilityClass("root")).toBe("ForestGeoMapDevice-root");
  });

  it("uses MUI's global class for the focused state", () => {
    expect(getGeoMapDeviceUtilityClass("focused")).toBe("Mui-focused");
  });
});
