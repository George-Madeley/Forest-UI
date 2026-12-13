import { describe, expect, it } from "vitest";

import notiAlertClasses, {
  getNotiAlertUtilityClass,
  notiAlertName,
} from "./notiAlertClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("notiAlertClasses", () => {
  it("names the theme component", () => {
    expect(notiAlertName).toBe("ForestNotiAlert");
  });

  it("has a class for every slot and state", () => {
    expect(notiAlertClasses).toEqual({
      root: "ForestNotiAlert-root",
      content: "ForestNotiAlert-content",
      actions: "ForestNotiAlert-actions",
      closeButton: "ForestNotiAlert-closeButton",
      actionArea: "ForestNotiAlert-actionArea",
    });
  });

  it("builds the class for a slot", () => {
    expect(getNotiAlertUtilityClass("root")).toBe("ForestNotiAlert-root");
  });
});
