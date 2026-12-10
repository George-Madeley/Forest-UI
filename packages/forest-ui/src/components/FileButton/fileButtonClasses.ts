import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const fileButtonName = "ForestFileButton" as const;

/**
 * HTML/CSS classes to access parts of the `FileButton` component
 */
export interface FileButtonClasses {
  /**
   * Added to the child button
   */
  root: string;
  /**
   * The hidden file input
   */
  input: string;
}

/**
 * Valid slot/state keys for `FileButton` utility classes.
 */
export type FileButtonClassKey = keyof FileButtonClasses;

/**
 * Generate a utility class name for a given `FileButton` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFileButtonUtilityClass(slot: string): string {
  return generateUtilityClass(fileButtonName, slot);
}

/**
 * Utility class map for the `FileButton` component.
 */
const fileButtonClasses: FileButtonClasses = generateUtilityClasses(
  fileButtonName,
  ["root", "input"] satisfies FileButtonClassKey[]
);

export default fileButtonClasses;
