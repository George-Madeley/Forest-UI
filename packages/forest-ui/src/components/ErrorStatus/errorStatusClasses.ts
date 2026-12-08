import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const errorStatusName = "ForestErrorStatus" as const;

/**
 * HTML/CSS classes to access parts of the `ErrorStatus` component.
 */
export interface ErrorStatusClasses {
  /**
   * The outermost element: the card, or the `fullPage` wrapper.
   */
  root: string;
  /**
   * The wrapper filling the viewport, with `fullPage`.
   */
  fullPage: string;
  /**
   * The card element.
   */
  card: string;
  /**
   * The header element.
   */
  header: string;
  /**
   * The avatar element.
   */
  avatar: string;
  /**
   * The code element.
   */
  code: string;
  /**
   * The content element.
   */
  content: string;
  /**
   * The title element.
   */
  title: string;
  /**
   * The message element.
   */
  message: string;
  /**
   * The actions element.
   */
  actions: string;
  /**
   * The collapsed section with a caught error's details.
   */
  details: string;
}

/**
 * Valid slot/state keys for `ErrorStatus` utility classes.
 */
export type ErrorStatusClassKey = keyof ErrorStatusClasses;

/**
 * Generate a utility class name for a given `ErrorStatus` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getErrorStatusUtilityClass(slot: string): string {
  return generateUtilityClass(errorStatusName, slot);
}

/**
 * Utility class map for the `ErrorStatus` component.
 */
const errorStatusClasses: ErrorStatusClasses = generateUtilityClasses(
  errorStatusName,
  [
    "root",
    "fullPage",
    "card",
    "header",
    "avatar",
    "code",
    "content",
    "title",
    "message",
    "actions",
    "details",
  ] satisfies ErrorStatusClassKey[]
);

export default errorStatusClasses;
