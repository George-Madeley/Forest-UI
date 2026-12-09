import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const reportCardName = "ForestReportCard" as const;

/**
 * HTML/CSS classes to access parts of the `ReportCard` component.
 */
export interface ReportCardClasses {
  /**
   * The outermost element: the card, or the `fullPage` wrapper.
   */
  root: string;
  /**
   * The root element with `severity="success"`.
   */
  colorSuccess: string;
  /**
   * The root element with `severity="info"`.
   */
  colorInfo: string;
  /**
   * The root element with `severity="warning"`.
   */
  colorWarning: string;
  /**
   * The root element with `severity="error"`.
   */
  colorError: string;
  /**
   * The wrapper that fills the viewport, with `fullPage`.
   */
  fullPage: string;
  /**
   * The card.
   */
  card: string;
  /**
   * The header, with the mesh behind the avatar and the headline.
   */
  header: string;
  /**
   * The avatar holding the icon.
   */
  avatar: string;
  /**
   * The large text under the avatar.
   */
  headline: string;
  /**
   * The content under the header.
   */
  content: string;
  /**
   * The heading.
   */
  title: string;
  /**
   * The text under the heading.
   */
  message: string;
  /**
   * The row of buttons.
   */
  actions: string;
}

/**
 * Valid slot/state keys for `ReportCard` utility classes.
 */
export type ReportCardClassKey = keyof ReportCardClasses;

/**
 * Generate a utility class name for a given `ReportCard` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getReportCardUtilityClass(slot: string): string {
  return generateUtilityClass(reportCardName, slot);
}

/**
 * Utility class map for the `ReportCard` component.
 */
const reportCardClasses: ReportCardClasses = generateUtilityClasses(
  reportCardName,
  [
    "root",
    "colorSuccess",
    "colorInfo",
    "colorWarning",
    "colorError",
    "fullPage",
    "card",
    "header",
    "avatar",
    "headline",
    "content",
    "title",
    "message",
    "actions",
  ] satisfies ReportCardClassKey[]
);

export default reportCardClasses;
