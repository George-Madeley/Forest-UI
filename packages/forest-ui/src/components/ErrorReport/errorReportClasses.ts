import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const errorReportName = "ForestErrorReport" as const;

/**
 * HTML/CSS classes to access parts of the `ErrorReport` component.
 */
export interface ErrorReportClasses {
  /**
   * The root element, the `ReportCard`'s root.
   */
  root: string;
  /**
   * The collapsed section with the error's details.
   */
  details: string;
}

/**
 * Valid slot/state keys for `ErrorReport` utility classes.
 */
export type ErrorReportClassKey = keyof ErrorReportClasses;

/**
 * Generate a utility class name for a given `ErrorReport` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getErrorReportUtilityClass(slot: string): string {
  return generateUtilityClass(errorReportName, slot);
}

/**
 * Utility class map for the `ErrorReport` component.
 */
const errorReportClasses: ErrorReportClasses = generateUtilityClasses(
  errorReportName,
  ["root", "details"] satisfies ErrorReportClassKey[]
);

export default errorReportClasses;
