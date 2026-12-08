import { describe, expect, it } from "vitest";

import errorStatusClasses, {
  errorStatusName,
  getErrorStatusUtilityClass,
} from "./errorStatusClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("errorStatusClasses", () => {
  it("names the theme component", () => {
    expect(errorStatusName).toBe("ForestErrorStatus");
  });

  it("has a class for every slot and state", () => {
    expect(errorStatusClasses).toEqual({
      root: "ForestErrorStatus-root",
      fullPage: "ForestErrorStatus-fullPage",
      card: "ForestErrorStatus-card",
      header: "ForestErrorStatus-header",
      avatar: "ForestErrorStatus-avatar",
      code: "ForestErrorStatus-code",
      content: "ForestErrorStatus-content",
      title: "ForestErrorStatus-title",
      message: "ForestErrorStatus-message",
      actions: "ForestErrorStatus-actions",
      details: "ForestErrorStatus-details",
    });
  });

  it("builds the class for a slot", () => {
    expect(getErrorStatusUtilityClass("root")).toBe("ForestErrorStatus-root");
  });
});
