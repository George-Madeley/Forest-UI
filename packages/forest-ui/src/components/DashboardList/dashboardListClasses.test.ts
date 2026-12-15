import { describe, expect, it } from "vitest";

import dashboardListClasses, {
  dashboardListName,
  getDashboardListUtilityClass,
} from "./dashboardListClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("dashboardListClasses", () => {
  it("names the theme component", () => {
    expect(dashboardListName).toBe("ForestDashboardList");
  });

  it("has a class for every slot and state", () => {
    expect(dashboardListClasses).toEqual({
      root: "ForestDashboardList-root",
      header: "ForestDashboardList-header",
      divider: "ForestDashboardList-divider",
      popover: "ForestDashboardList-popover",
      depth0: "ForestDashboardList-depth0",
      depth1: "ForestDashboardList-depth1",
      depth2: "ForestDashboardList-depth2",
      depth3: "ForestDashboardList-depth3",
      hiddenIcons: "ForestDashboardList-hiddenIcons",
      sizeSmall: "ForestDashboardList-sizeSmall",
      sizeMedium: "ForestDashboardList-sizeMedium",
      variantRail: "ForestDashboardList-variantRail",
    });
  });

  it("builds the class for a slot", () => {
    expect(getDashboardListUtilityClass("root")).toBe(
      "ForestDashboardList-root"
    );
  });
});
