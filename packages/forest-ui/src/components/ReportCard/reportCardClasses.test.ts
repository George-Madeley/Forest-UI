import { describe, expect, it } from "vitest";

import reportCardClasses, {
  getReportCardUtilityClass,
  reportCardName,
} from "./reportCardClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("reportCardClasses", () => {
  it("names the theme component", () => {
    expect(reportCardName).toBe("ForestReportCard");
  });

  it("has a class for every slot and state", () => {
    expect(reportCardClasses).toEqual({
      root: "ForestReportCard-root",
      colorSuccess: "ForestReportCard-colorSuccess",
      colorInfo: "ForestReportCard-colorInfo",
      colorWarning: "ForestReportCard-colorWarning",
      colorError: "ForestReportCard-colorError",
      fullPage: "ForestReportCard-fullPage",
      card: "ForestReportCard-card",
      header: "ForestReportCard-header",
      avatar: "ForestReportCard-avatar",
      headline: "ForestReportCard-headline",
      content: "ForestReportCard-content",
      title: "ForestReportCard-title",
      message: "ForestReportCard-message",
      actions: "ForestReportCard-actions",
    });
  });

  it("builds the class for a slot", () => {
    expect(getReportCardUtilityClass("root")).toBe("ForestReportCard-root");
  });
});
