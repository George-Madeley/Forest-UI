import { describe, expect, it } from "vitest";

import macAddressFieldClasses, {
  getMacAddressFieldUtilityClass,
  macAddressFieldName,
} from "./macAddressFieldClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("macAddressFieldClasses", () => {
  it("names the theme component", () => {
    expect(macAddressFieldName).toBe("ForestMacAddressField");
  });

  it("has a class for every slot and state", () => {
    expect(macAddressFieldClasses).toEqual({
      root: "ForestMacAddressField-root",
      invalid: "ForestMacAddressField-invalid",
    });
  });

  it("builds the class for a slot", () => {
    expect(getMacAddressFieldUtilityClass("root")).toBe(
      "ForestMacAddressField-root"
    );
  });
});
