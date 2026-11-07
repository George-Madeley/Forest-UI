import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const notiDrawerName = "ForestNotiDrawer" as const;

/**
 * HTML/CSS classes to access parts of the `NotiDrawer` component.
 */
export interface NotiDrawerClasses {
  /** The root `Drawer` element. */
  root: string;
  /** The main content container inside the drawer. */
  container: string;
  /** The header row containing close button and title. */
  header: string;
  /** The close button in the drawer header. */
  closeButton: string;
  /** The drawer title. */
  title: string;
  /** Invisible placeholder button used to preserve title centering. */
  titlePlaceholder: string;
  /** Top divider separating header from content list. */
  dividerTop: string;
  /** Bottom divider separating content list from footer. */
  dividerBottom: string;
  /** Scrollable notifications list container. */
  list: string;
  /** Empty-state text. */
  empty: string;
  /** Alert item for each notification. */
  item: string;
  /** Actions container inside each notification item. */
  itemActions: string;
  /** "Close" button for an individual notification. */
  itemCloseButton: string;
  /** Wrapper for notification body content. */
  itemBody: string;
  /** Notification message text. */
  itemMessage: string;
  /** Notification timestamp text. */
  itemTimestamp: string;
  /** Footer "Clear" button. */
  clearButton: string;
}

/**
 * Valid slot/state keys for `NotiDrawer` utility classes.
 */
export type NotiDrawerClassKey = keyof NotiDrawerClasses;

/**
 * Generate a utility class name for a given `NotiDrawer` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getNotiDrawerUtilityClass(slot: string): string {
  return generateUtilityClass(notiDrawerName, slot);
}

/**
 * Utility class map for the `NotiDrawer` component.
 */
const notiDrawerClasses: NotiDrawerClasses = generateUtilityClasses(
  notiDrawerName,
  [
    "root",
    "container",
    "header",
    "closeButton",
    "title",
    "titlePlaceholder",
    "dividerTop",
    "dividerBottom",
    "list",
    "empty",
    "item",
    "itemActions",
    "itemCloseButton",
    "itemBody",
    "itemMessage",
    "itemTimestamp",
    "clearButton",
  ] satisfies NotiDrawerClassKey[]
);

export default notiDrawerClasses;
