import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const accountName = "ForestAccount" as const;

/**
 * HTML/CSS classes to access parts of the `Account` component.
 */
export interface AccountClasses {
  /** The sign-in button, or the avatar button when signed in. */
  root: string;
  /** The sign-in button shown while signed out. */
  signInButton: string;
  /** The avatar button that opens the popover. */
  avatarButton: string;
  /** Every avatar. */
  avatar: string;
  /** The popover's paper. */
  popover: string;
  /** The user's details in the popover. */
  preview: string;
  /** The user's name. */
  name: string;
  /** The user's email address. */
  email: string;
  /** The menu holding the items passed as `children`. */
  menu: string;
  /** The row holding the sign-out button. */
  footer: string;
  /** The sign-out button. */
  signOutButton: string;
}

/**
 * Valid slot keys for `Account` utility classes.
 */
export type AccountClassKey = keyof AccountClasses;

/**
 * Generate a utility class name for a given `Account` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getAccountUtilityClass(slot: string): string {
  return generateUtilityClass(accountName, slot);
}

/**
 * Utility class map for the `Account` component.
 */
const accountClasses: AccountClasses = generateUtilityClasses(accountName, [
  "root",
  "signInButton",
  "avatarButton",
  "avatar",
  "popover",
  "preview",
  "name",
  "email",
  "menu",
  "footer",
  "signOutButton",
] satisfies AccountClassKey[]);

export default accountClasses;
