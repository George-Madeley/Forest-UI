import { describe, expect, it } from "vitest";

import dashboardItemClasses, {
  dashboardItemName,
  getDashboardItemUtilityClass,
} from "./dashboardItemClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("dashboardItemClasses", () => {
  it("names the theme component", () => {
    expect(dashboardItemName).toBe("ForestDashboardItem");
  });

  it("has a class for every slot and state", () => {
    expect(dashboardItemClasses).toEqual({
      root: "ForestDashboardItem-root",
      button: "ForestDashboardItem-button",
      iconContainer: "ForestDashboardItem-iconContainer",
      icon: "ForestDashboardItem-icon",
      avatar: "ForestDashboardItem-avatar",
      title: "ForestDashboardItem-title",
      text: "ForestDashboardItem-text",
      chevron: "ForestDashboardItem-chevron",
      nestedPopover: "ForestDashboardItem-nestedPopover",
      selected: "Mui-selected",
      disabled: "Mui-disabled",
      popover: "ForestDashboardItem-popover",
      hideIcons: "ForestDashboardItem-hideIcons",
      sizeSmall: "ForestDashboardItem-sizeSmall",
      sizeMedium: "ForestDashboardItem-sizeMedium",
      variantRail: "ForestDashboardItem-variantRail",
    });
  });

  it("builds the class for a slot", () => {
    expect(getDashboardItemUtilityClass("root")).toBe(
      "ForestDashboardItem-root"
    );
  });

  it("uses MUI's global class for the selected state", () => {
    expect(getDashboardItemUtilityClass("selected")).toBe("Mui-selected");
  });
});
