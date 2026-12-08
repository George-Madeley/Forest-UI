import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const alertDialogName = "ForestAlertDialog" as const;

/**
 * HTML/CSS classes to access parts of the `AlertDialog` component
 */
export interface AlertDialogClasses {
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
   * The OK button
   */
  okButton: string;
}

/**
 * Valid slot/state keys for `AlertDialog` utility classes.
 */
export type AlertDialogClassKey = keyof AlertDialogClasses;

/**
 * Generate a utility class name for a given `AlertDialog` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getAlertDialogUtilityClass(slot: string): string {
  return generateUtilityClass(alertDialogName, slot);
}

/**
 * Utility class map for the `AlertDialog` component.
 */
const alertDialogClasses: AlertDialogClasses = generateUtilityClasses(
  alertDialogName,
  [
    "root",
    "title",
    "content",
    "actions",
    "okButton",
  ] satisfies AlertDialogClassKey[]
);

export default alertDialogClasses;
