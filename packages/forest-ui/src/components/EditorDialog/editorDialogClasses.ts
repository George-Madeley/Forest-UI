import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const editorDialogName = "ForestEditorDialog" as const;

/**
 * HTML/CSS classes to access parts of the `EditorDialog` component
 */
export interface EditorDialogClasses {
  /**
   * The root of the dialog
   */
  root: string;
  /**
   * The form wrapping the title, content and actions
   */
  form: string;
  /**
   * The dialog title
   */
  title: string;
  /**
   * The dialog content
   */
  content: string;
  /**
   * The container of the buttons
   */
  actions: string;
  /**
   * The text above the editor
   */
  message: string;
  /**
   * The editor's text field
   */
  editor: string;
  /**
   * The Cancel button
   */
  cancelButton: string;
  /**
   * The OK button
   */
  okButton: string;
  /**
   * The root of the dialog when it fills the screen
   */
  fullScreen: string;
}

/**
 * Valid slot/state keys for `EditorDialog` utility classes.
 */
export type EditorDialogClassKey = keyof EditorDialogClasses;

/**
 * Generate a utility class name for a given `EditorDialog` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getEditorDialogUtilityClass(slot: string): string {
  return generateUtilityClass(editorDialogName, slot);
}

/**
 * Utility class map for the `EditorDialog` component.
 */
const editorDialogClasses: EditorDialogClasses = generateUtilityClasses(
  editorDialogName,
  [
    "root",
    "form",
    "title",
    "content",
    "actions",
    "message",
    "editor",
    "cancelButton",
    "okButton",
    "fullScreen",
  ] satisfies EditorDialogClassKey[]
);

export default editorDialogClasses;
