import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const loadingReportName = "ForestLoadingReport" as const;

/**
 * HTML/CSS classes to access parts of the `LoadingReport` component.
 */
export interface LoadingReportClasses {
  /**
   * The root element.
   */
  root: string;
  /**
   * The progress element.
   */
  progress: string;
  /**
   * The value element.
   */
  value: string;
}

/**
 * Valid slot/state keys for `LoadingReport` utility classes.
 */
export type LoadingReportClassKey = keyof LoadingReportClasses;

/**
 * Generate a utility class name for a given `LoadingReport` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getLoadingReportUtilityClass(slot: string): string {
  return generateUtilityClass(loadingReportName, slot);
}

/**
 * Utility class map for the `LoadingReport` component.
 */
const loadingReportClasses: LoadingReportClasses = generateUtilityClasses(
  loadingReportName,
  ["root", "progress", "value"] satisfies LoadingReportClassKey[]
);

export default loadingReportClasses;
