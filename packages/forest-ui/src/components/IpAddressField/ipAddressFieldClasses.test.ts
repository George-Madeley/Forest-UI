import { describe, expect, it } from "vitest";

import ipAddressFieldClasses, {
  getIpAddressFieldUtilityClass,
  ipAddressFieldName,
} from "./ipAddressFieldClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("ipAddressFieldClasses", () => {
  it("names the theme component", () => {
    expect(ipAddressFieldName).toBe("ForestIpAddressField");
  });

  it("has a class for every slot and state", () => {
    expect(ipAddressFieldClasses).toEqual({
      root: "ForestIpAddressField-root",
      invalid: "ForestIpAddressField-invalid",
    });
  });

  it("builds the class for a slot", () => {
    expect(getIpAddressFieldUtilityClass("root")).toBe(
      "ForestIpAddressField-root"
    );
  });
});
