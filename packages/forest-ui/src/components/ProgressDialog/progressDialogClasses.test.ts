import { describe, expect, it } from "vitest";

import progressDialogClasses, {
  getProgressDialogUtilityClass,
  progressDialogName,
} from "./progressDialogClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("progressDialogClasses", () => {
  it("names the theme component", () => {
    expect(progressDialogName).toBe("ForestProgressDialog");
  });

  it("has a class for every slot and state", () => {
    expect(progressDialogClasses).toEqual({
      root: "ForestProgressDialog-root",
      title: "ForestProgressDialog-title",
      content: "ForestProgressDialog-content",
      message: "ForestProgressDialog-message",
      progress: "ForestProgressDialog-progress",
      indicator: "ForestProgressDialog-indicator",
      label: "ForestProgressDialog-label",
      actions: "ForestProgressDialog-actions",
      cancelButton: "ForestProgressDialog-cancelButton",
      circular: "ForestProgressDialog-circular",
      linear: "ForestProgressDialog-linear",
    });
  });

  it("builds the class for a slot", () => {
    expect(getProgressDialogUtilityClass("root")).toBe(
      "ForestProgressDialog-root"
    );
  });
});
