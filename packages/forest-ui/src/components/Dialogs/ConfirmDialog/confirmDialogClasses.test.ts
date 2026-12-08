import { describe, expect, it } from "vitest";

import confirmDialogClasses, {
  confirmDialogName,
  getConfirmDialogUtilityClass,
} from "./confirmDialogClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("confirmDialogClasses", () => {
  it("names the theme component", () => {
    expect(confirmDialogName).toBe("ForestConfirmDialog");
  });

  it("has a class for every slot and state", () => {
    expect(confirmDialogClasses).toEqual({
      root: "ForestConfirmDialog-root",
      title: "ForestConfirmDialog-title",
      content: "ForestConfirmDialog-content",
      actions: "ForestConfirmDialog-actions",
      cancelButton: "ForestConfirmDialog-cancelButton",
      okButton: "ForestConfirmDialog-okButton",
    });
  });

  it("builds the class for a slot", () => {
    expect(getConfirmDialogUtilityClass("root")).toBe(
      "ForestConfirmDialog-root"
    );
  });
});
