import { describe, expect, it } from "vitest";

import alertDialogClasses, {
  alertDialogName,
  getAlertDialogUtilityClass,
} from "./alertDialogClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("alertDialogClasses", () => {
  it("names the theme component", () => {
    expect(alertDialogName).toBe("ForestAlertDialog");
  });

  it("has a class for every slot and state", () => {
    expect(alertDialogClasses).toEqual({
      root: "ForestAlertDialog-root",
      title: "ForestAlertDialog-title",
      content: "ForestAlertDialog-content",
      actions: "ForestAlertDialog-actions",
      okButton: "ForestAlertDialog-okButton",
    });
  });

  it("builds the class for a slot", () => {
    expect(getAlertDialogUtilityClass("root")).toBe("ForestAlertDialog-root");
  });
});
