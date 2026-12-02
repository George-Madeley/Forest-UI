import { describe, expect, it } from "vitest";

import notiDrawerClasses, {
  getNotiDrawerUtilityClass,
  notiDrawerName,
} from "./notiDrawerClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("notiDrawerClasses", () => {
  it("names the theme component", () => {
    expect(notiDrawerName).toBe("ForestNotiDrawer");
  });

  it("has a class for every slot and state", () => {
    expect(notiDrawerClasses).toEqual({
      root: "ForestNotiDrawer-root",
      container: "ForestNotiDrawer-container",
      header: "ForestNotiDrawer-header",
      closeButton: "ForestNotiDrawer-closeButton",
      title: "ForestNotiDrawer-title",
      titlePlaceholder: "ForestNotiDrawer-titlePlaceholder",
      dividerTop: "ForestNotiDrawer-dividerTop",
      dividerBottom: "ForestNotiDrawer-dividerBottom",
      list: "ForestNotiDrawer-list",
      empty: "ForestNotiDrawer-empty",
      item: "ForestNotiDrawer-item",
      itemActions: "ForestNotiDrawer-itemActions",
      itemCloseButton: "ForestNotiDrawer-itemCloseButton",
      itemBody: "ForestNotiDrawer-itemBody",
      itemMessage: "ForestNotiDrawer-itemMessage",
      itemTimestamp: "ForestNotiDrawer-itemTimestamp",
      clearButton: "ForestNotiDrawer-clearButton",
    });
  });

  it("builds the class for a slot", () => {
    expect(getNotiDrawerUtilityClass("root")).toBe("ForestNotiDrawer-root");
  });
});
