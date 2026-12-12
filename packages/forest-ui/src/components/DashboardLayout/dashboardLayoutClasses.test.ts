import { describe, expect, it } from "vitest";

import dashboardLayoutClasses, {
  dashboardLayoutName,
  getDashboardLayoutUtilityClass,
} from "./dashboardLayoutClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("dashboardLayoutClasses", () => {
  it("names the theme component", () => {
    expect(dashboardLayoutName).toBe("ForestDashboardLayout");
  });

  it("has a class for every slot and state", () => {
    expect(dashboardLayoutClasses).toEqual({
      root: "ForestDashboardLayout-root",
      appBar: "ForestDashboardLayout-appBar",
      toolbar: "ForestDashboardLayout-toolbar",
      titleArea: "ForestDashboardLayout-titleArea",
      titleLink: "ForestDashboardLayout-titleLink",
      titleLogo: "ForestDashboardLayout-titleLogo",
      titleText: "ForestDashboardLayout-titleText",
      actions: "ForestDashboardLayout-actions",
      navigationDrawer: "ForestDashboardLayout-navigationDrawer",
      navigationNav: "ForestDashboardLayout-navigationNav",
      skipLink: "ForestDashboardLayout-skipLink",
      body: "ForestDashboardLayout-body",
      main: "ForestDashboardLayout-main",
      content: "ForestDashboardLayout-content",
      footer: "ForestDashboardLayout-footer",
      headerUnderlap: "ForestDashboardLayout-headerUnderlap",
      footerUnderlap: "ForestDashboardLayout-footerUnderlap",
      menuButton: "ForestDashboardLayout-menuButton",
      drawerOpen: "ForestDashboardLayout-drawerOpen",
      drawerClosed: "ForestDashboardLayout-drawerClosed",
      viewportDesktop: "ForestDashboardLayout-viewportDesktop",
      viewportTablet: "ForestDashboardLayout-viewportTablet",
      viewportMobile: "ForestDashboardLayout-viewportMobile",
    });
  });

  it("builds the class for a slot", () => {
    expect(getDashboardLayoutUtilityClass("root")).toBe(
      "ForestDashboardLayout-root"
    );
  });
});
