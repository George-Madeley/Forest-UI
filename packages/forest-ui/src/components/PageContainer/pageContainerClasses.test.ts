import { describe, expect, it } from "vitest";

import pageContainerClasses, {
  getPageContainerUtilityClass,
  pageContainerName,
} from "./pageContainerClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("pageContainerClasses", () => {
  it("names the theme component", () => {
    expect(pageContainerName).toBe("ForestPageContainer");
  });

  it("has a class for every slot and state", () => {
    expect(pageContainerClasses).toEqual({
      root: "ForestPageContainer-root",
      header: "ForestPageContainer-header",
      title: "ForestPageContainer-title",
      titleIcon: "ForestPageContainer-titleIcon",
      backButton: "ForestPageContainer-backButton",
      toolbar: "ForestPageContainer-toolbar",
      content: "ForestPageContainer-content",
      body: "ForestPageContainer-body",
    });
  });

  it("builds the class for a slot", () => {
    expect(getPageContainerUtilityClass("root")).toBe(
      "ForestPageContainer-root"
    );
  });
});
