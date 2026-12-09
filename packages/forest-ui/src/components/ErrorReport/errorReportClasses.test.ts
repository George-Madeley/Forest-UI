import { describe, expect, it } from "vitest";

import errorReportClasses, {
  errorReportName,
  getErrorReportUtilityClass,
} from "./errorReportClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("errorReportClasses", () => {
  it("names the theme component", () => {
    expect(errorReportName).toBe("ForestErrorReport");
  });

  it("has a class for every slot and state", () => {
    expect(errorReportClasses).toEqual({
      root: "ForestErrorReport-root",
      details: "ForestErrorReport-details",
    });
  });

  it("builds the class for a slot", () => {
    expect(getErrorReportUtilityClass("root")).toBe("ForestErrorReport-root");
  });
});
