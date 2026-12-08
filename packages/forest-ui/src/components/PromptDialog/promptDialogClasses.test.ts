import { describe, expect, it } from "vitest";

import promptDialogClasses, {
  getPromptDialogUtilityClass,
  promptDialogName,
} from "./promptDialogClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("promptDialogClasses", () => {
  it("names the theme component", () => {
    expect(promptDialogName).toBe("ForestPromptDialog");
  });

  it("has a class for every slot and state", () => {
    expect(promptDialogClasses).toEqual({
      root: "ForestPromptDialog-root",
      form: "ForestPromptDialog-form",
      title: "ForestPromptDialog-title",
      content: "ForestPromptDialog-content",
      message: "ForestPromptDialog-message",
      field: "ForestPromptDialog-field",
      actions: "ForestPromptDialog-actions",
      cancelButton: "ForestPromptDialog-cancelButton",
      okButton: "ForestPromptDialog-okButton",
    });
  });

  it("builds the class for a slot", () => {
    expect(getPromptDialogUtilityClass("root")).toBe("ForestPromptDialog-root");
  });
});
