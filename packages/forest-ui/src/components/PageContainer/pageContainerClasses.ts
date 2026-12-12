import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const pageContainerName = "ForestPageContainer" as const;

/**
 * HTML/CSS classes to access parts of the `PageContainer` component.
 */
export interface PageContainerClasses {
  /** Root MUI Container element. */
  root: string;
  /** Header row containing title + toolbar. */
  header: string;
  /** Title element. */
  title: string;
  /** The active page's icon in the title. */
  titleIcon: string;
  /** The link to the parent page, with `backButton`. */
  backButton: string;
  /** Toolbar wrapper. */
  toolbar: string;
  /** Main content wrapper under root. */
  content: string;
  /** Body wrapper that renders children. */
  body: string;
}

/**
 * Valid slot/state keys for `PageContainer` utility classes.
 */
export type PageContainerClassKey = keyof PageContainerClasses;

/**
 * Returns the utility class name for a given slot.
 */
export function getPageContainerUtilityClass(slot: string): string {
  return generateUtilityClass(pageContainerName, slot);
}

/**
 * Utility class map for the `PageContainer` component.
 */
const pageContainerClasses: PageContainerClasses = generateUtilityClasses(
  pageContainerName,
  [
    "root",
    "header",
    "title",
    "titleIcon",
    "backButton",
    "toolbar",
    "content",
    "body",
  ] satisfies PageContainerClassKey[]
);

export default pageContainerClasses;
