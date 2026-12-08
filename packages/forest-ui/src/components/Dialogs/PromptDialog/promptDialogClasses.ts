import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const promptDialogName = "ForestPromptDialog" as const;

/**
 * HTML/CSS classes to access parts of the `PromptDialog` component
 */
export interface PromptDialogClasses {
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
   * The message, which labels the text field
   */
  message: string;
  /**
   * The text field
   */
  field: string;
  /**
   * The Cancel button
   */
  cancelButton: string;
  /**
   * The OK button
   */
  okButton: string;
}

/**
 * Valid slot/state keys for `PromptDialog` utility classes.
 */
export type PromptDialogClassKey = keyof PromptDialogClasses;

/**
 * Generate a utility class name for a given `PromptDialog` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getPromptDialogUtilityClass(slot: string): string {
  return generateUtilityClass(promptDialogName, slot);
}

/**
 * Utility class map for the `PromptDialog` component.
 */
const promptDialogClasses: PromptDialogClasses = generateUtilityClasses(
  promptDialogName,
  [
    "root",
    "form",
    "title",
    "content",
    "actions",
    "message",
    "field",
    "cancelButton",
    "okButton",
  ] satisfies PromptDialogClassKey[]
);

export default promptDialogClasses;
