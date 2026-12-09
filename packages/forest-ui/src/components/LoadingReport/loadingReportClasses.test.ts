import { describe, expect, it } from "vitest";

import loadingReportClasses, {
  getLoadingReportUtilityClass,
  loadingReportName,
} from "./loadingReportClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("loadingReportClasses", () => {
  it("names the theme component", () => {
    expect(loadingReportName).toBe("ForestLoadingReport");
  });

  it("has a class for every slot and state", () => {
    expect(loadingReportClasses).toEqual({
      root: "ForestLoadingReport-root",
      progress: "ForestLoadingReport-progress",
      value: "ForestLoadingReport-value",
    });
  });

  it("builds the class for a slot", () => {
    expect(getLoadingReportUtilityClass("root")).toBe(
      "ForestLoadingReport-root"
    );
  });
});
