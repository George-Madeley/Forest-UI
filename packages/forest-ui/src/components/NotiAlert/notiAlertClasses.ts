import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const notiAlertName = "ForestNotiAlert" as const;

/**
 * HTML/CSS classes to access parts of the `NotiAlert` component.
 */
export interface NotiAlertClasses {
  /**
   * The root element of the `NotiAlert` component.
   */
  root: string;
  /**
   * The `Alert` element rendering the notification's message and severity
   * styling.
   */
  content: string;
  /**
   * The `Stack` wrapping the custom action(s) and the dismiss button.
   */
  actions: string;
  /**
   * The dismiss ("close") `IconButton`.
   */
  closeButton: string;
  /**
   * The button over the whole notification, when it is an action area.
   */
  actionArea: string;
}

/**
 * Valid slot/state keys for `NotiAlert` utility classes.
 */
export type NotiAlertClassKey = keyof NotiAlertClasses;

/**
 * Generate a utility class name for a given `NotiAlert` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getNotiAlertUtilityClass(slot: string): string {
  return generateUtilityClass(notiAlertName, slot);
}

/**
 * Utility class map for the `NotiAlert` component.
 */
const notiAlertClasses: NotiAlertClasses = generateUtilityClasses(
  notiAlertName,
  [
    "root",
    "content",
    "actions",
    "closeButton",
    "actionArea",
  ] satisfies NotiAlertClassKey[]
);

export default notiAlertClasses;
