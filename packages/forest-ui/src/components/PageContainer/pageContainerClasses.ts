import generateUtilityClass from "@mui/utils/generateUtilityClass";
import generateUtilityClasses from "@mui/utils/generateUtilityClasses";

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
  /** Toolbar wrapper. */
  toolbar: string;
  /** Main content wrapper under root. */
  content: string;
  /** Body wrapper that renders children. */
  body: string;
}

export type PageContainerClassKey = keyof PageContainerClasses;

/**
 * Returns the utility class name for a given slot.
 */
export function getPageContainerUtilityClass(slot: string): string {
  return generateUtilityClass(pageContainerName, slot);
}

const pageContainerClasses: PageContainerClasses = generateUtilityClasses(
  pageContainerName,
  [
    "root",
    "header",
    "title",
    "toolbar",
    "content",
    "body",
  ] satisfies PageContainerClassKey[]
);

export default pageContainerClasses;
