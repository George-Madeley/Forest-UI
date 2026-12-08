import { describe, expect, it } from "vitest";

import loadingStatusClasses, {
  getLoadingStatusUtilityClass,
  loadingStatusName,
} from "./loadingStatusClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("loadingStatusClasses", () => {
  it("names the theme component", () => {
    expect(loadingStatusName).toBe("ForestLoadingStatus");
  });

  it("has a class for every slot and state", () => {
    expect(loadingStatusClasses).toEqual({
      root: "ForestLoadingStatus-root",
      progress: "ForestLoadingStatus-progress",
      value: "ForestLoadingStatus-value",
    });
  });

  it("builds the class for a slot", () => {
    expect(getLoadingStatusUtilityClass("root")).toBe(
      "ForestLoadingStatus-root"
    );
  });
});
