import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const confirmDialogName = "ForestConfirmDialog" as const;

/**
 * HTML/CSS classes to access parts of the `ConfirmDialog` component
 */
export interface ConfirmDialogClasses {
  /**
   * The root of the dialog
   */
  root: string;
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
   * The Cancel button
   */
  cancelButton: string;
  /**
   * The OK button
   */
  okButton: string;
}

/**
 * Valid slot/state keys for `ConfirmDialog` utility classes.
 */
export type ConfirmDialogClassKey = keyof ConfirmDialogClasses;

/**
 * Generate a utility class name for a given `ConfirmDialog` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getConfirmDialogUtilityClass(slot: string): string {
  return generateUtilityClass(confirmDialogName, slot);
}

/**
 * Utility class map for the `ConfirmDialog` component.
 */
const confirmDialogClasses: ConfirmDialogClasses = generateUtilityClasses(
  confirmDialogName,
  [
    "root",
    "title",
    "content",
    "actions",
    "cancelButton",
    "okButton",
  ] satisfies ConfirmDialogClassKey[]
);

export default confirmDialogClasses;
