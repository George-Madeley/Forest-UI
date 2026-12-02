import { describe, expect, it } from "vitest";

import buttonDropdownClasses, {
  buttonDropdownName,
  getButtonDropdownUtilityClass,
} from "./buttonDropdownClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("buttonDropdownClasses", () => {
  it("names the theme component", () => {
    expect(buttonDropdownName).toBe("ForestButtonDropdown");
  });

  it("has a class for every slot and state", () => {
    expect(buttonDropdownClasses).toEqual({
      root: "ForestButtonDropdown-root",
      button: "ForestButtonDropdown-button",
      toggle: "ForestButtonDropdown-toggle",
      menu: "ForestButtonDropdown-menu",
      menuItem: "ForestButtonDropdown-menuItem",
      iconOnly: "ForestButtonDropdown-iconOnly",
    });
  });

  it("builds the class for a slot", () => {
    expect(getButtonDropdownUtilityClass("root")).toBe(
      "ForestButtonDropdown-root"
    );
  });
});
