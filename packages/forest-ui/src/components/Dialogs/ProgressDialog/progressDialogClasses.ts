import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const progressDialogName = "ForestProgressDialog" as const;

/**
 * HTML/CSS classes to access parts of the `ProgressDialog` component
 */
export interface ProgressDialogClasses {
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
   * The text under the title
   */
  message: string;
  /**
   * The container of the indicator and its percentage
   */
  progress: string;
  /**
   * The circular or linear progress indicator
   */
  indicator: string;
  /**
   * The percentage beside a determinate indicator
   */
  label: string;
  /**
   * The Cancel button
   */
  cancelButton: string;
  /**
   * The root of the dialog with a circular indicator
   */
  circular: string;
  /**
   * The root of the dialog with a linear indicator
   */
  linear: string;
}

/**
 * Valid slot/state keys for `ProgressDialog` utility classes.
 */
export type ProgressDialogClassKey = keyof ProgressDialogClasses;

/**
 * Generate a utility class name for a given `ProgressDialog` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getProgressDialogUtilityClass(slot: string): string {
  return generateUtilityClass(progressDialogName, slot);
}

/**
 * Utility class map for the `ProgressDialog` component.
 */
const progressDialogClasses: ProgressDialogClasses = generateUtilityClasses(
  progressDialogName,
  [
    "root",
    "title",
    "content",
    "actions",
    "message",
    "progress",
    "indicator",
    "label",
    "cancelButton",
    "circular",
    "linear",
  ] satisfies ProgressDialogClassKey[]
);

export default progressDialogClasses;
