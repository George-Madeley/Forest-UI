import { describe, expect, it } from "vitest";

import phoneFieldClasses, {
  getPhoneFieldUtilityClass,
  phoneFieldName,
} from "./phoneFieldClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("phoneFieldClasses", () => {
  it("names the theme component", () => {
    expect(phoneFieldName).toBe("ForestPhoneField");
  });

  it("has a class for every slot and state", () => {
    expect(phoneFieldClasses).toEqual({
      root: "ForestPhoneField-root",
      adornment: "ForestPhoneField-adornment",
      countrySelect: "ForestPhoneField-countrySelect",
      countryOption: "ForestPhoneField-countryOption",
      flag: "ForestPhoneField-flag",
      disabled: "Mui-disabled",
    });
  });

  it("builds the class for a slot", () => {
    expect(getPhoneFieldUtilityClass("root")).toBe("ForestPhoneField-root");
  });

  it("uses MUI's global class for the disabled state", () => {
    expect(getPhoneFieldUtilityClass("disabled")).toBe("Mui-disabled");
  });
});
