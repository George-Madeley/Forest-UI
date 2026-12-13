import { describe, expect, it } from "vitest";

import infoLabelClasses, {
  getInfoLabelUtilityClass,
  infoLabelName,
} from "./infoLabelClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("infoLabelClasses", () => {
  it("names the theme component", () => {
    expect(infoLabelName).toBe("ForestInfoLabel");
  });

  it("has a class for every slot and state", () => {
    expect(infoLabelClasses).toEqual({
      root: "ForestInfoLabel-root",
      label: "ForestInfoLabel-label",
      info: "ForestInfoLabel-info",
      button: "ForestInfoLabel-button",
      actions: "ForestInfoLabel-actions",
      stack: "ForestInfoLabel-stack",
      alert: "ForestInfoLabel-alert",
      child: "ForestInfoLabel-child",
      disabled: "Mui-disabled",
      small: "ForestInfoLabel-small",
      medium: "ForestInfoLabel-medium",
    });
  });

  it("builds the class for a slot", () => {
    expect(getInfoLabelUtilityClass("root")).toBe("ForestInfoLabel-root");
  });

  it("uses MUI's global class for the disabled state", () => {
    expect(getInfoLabelUtilityClass("disabled")).toBe("Mui-disabled");
  });
});
