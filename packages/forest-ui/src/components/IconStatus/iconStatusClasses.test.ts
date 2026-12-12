import { describe, expect, it } from "vitest";

import iconStatusClasses, {
  getIconButtonUtilityClass,
  getIconStatusUtilityClass,
  iconStatusName,
} from "./iconStatusClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("iconStatusClasses", () => {
  it("names the theme component", () => {
    expect(iconStatusName).toBe("ForestIconStatus");
  });

  it("has a class for every slot and state", () => {
    expect(iconStatusClasses).toEqual({
      root: "ForestIconStatus-root",
      icon: "ForestIconStatus-icon",
      content: "ForestIconStatus-content",
      heading: "ForestIconStatus-heading",
      caption: "ForestIconStatus-caption",
      disabled: "Mui-disabled",
      small: "ForestIconStatus-small",
      medium: "ForestIconStatus-medium",
      multiline: "ForestIconStatus-multiline",
      colorSuccess: "ForestIconStatus-colorSuccess",
      colorWarning: "ForestIconStatus-colorWarning",
      colorError: "ForestIconStatus-colorError",
      colorDisabled: "ForestIconStatus-colorDisabled",
    });
  });

  it("builds the class for a slot", () => {
    expect(getIconStatusUtilityClass("root")).toBe("ForestIconStatus-root");
  });

  it("uses MUI's global class for the disabled state", () => {
    expect(getIconStatusUtilityClass("disabled")).toBe("Mui-disabled");
  });

  it("keeps the deprecated getIconButtonUtilityClass alias", () => {
    expect(getIconButtonUtilityClass).toBe(getIconStatusUtilityClass);
  });
});
