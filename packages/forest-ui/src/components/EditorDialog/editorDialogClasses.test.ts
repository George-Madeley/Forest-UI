import { describe, expect, it } from "vitest";

import editorDialogClasses, {
  editorDialogName,
  getEditorDialogUtilityClass,
} from "./editorDialogClasses";

// Consumers target these names in CSS and theme overrides: renaming one is breaking.
describe("editorDialogClasses", () => {
  it("names the theme component", () => {
    expect(editorDialogName).toBe("ForestEditorDialog");
  });

  it("has a class for every slot and state", () => {
    expect(editorDialogClasses).toEqual({
      root: "ForestEditorDialog-root",
      form: "ForestEditorDialog-form",
      title: "ForestEditorDialog-title",
      content: "ForestEditorDialog-content",
      message: "ForestEditorDialog-message",
      editor: "ForestEditorDialog-editor",
      actions: "ForestEditorDialog-actions",
      cancelButton: "ForestEditorDialog-cancelButton",
      okButton: "ForestEditorDialog-okButton",
      fullScreen: "ForestEditorDialog-fullScreen",
    });
  });

  it("builds the class for a slot", () => {
    expect(getEditorDialogUtilityClass("root")).toBe("ForestEditorDialog-root");
  });
});
