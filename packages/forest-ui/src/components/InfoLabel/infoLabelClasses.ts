import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const infoLabelName = "ForestInfoLabel" as const;

/**
 * HTML/CSS classes to access parts of the `InfoLabel` component
 */
export interface InfoLabelClasses {
  /**
   * The root of the `InfoLabel` component
   */
  root: string;
  /**
   * The container of the `InfoLabel` label
   */
  label: string;
  /**
   * The container of the `InfoLabel` info button
   */
  info: string;
  /**
   * The info button
   */
  button: string;
  /**
   * The Stack component that wraps the Alert variant
   */
  stack: string;
  /**
   * The alert component rendered in the alert variant
   */
  alert: string;
  /**
   * The container of the `InfoLabel` child
   */
  child: string;
  /**
   * The root of the `InfoLabel` component if the `disabled` prop is set
   */
  disabled: string;
  /**
   * The root of the `InfoLabel` component if the `size` is small
   */
  small: string;
  /**
   * The root of the `InfoLabel` component if the `size` is medium
   */
  medium: string;
}

/**
 * Misspelt alias of {@link InfoLabelClasses}.
 *
 * @deprecated Use {@link InfoLabelClasses} instead.
 */
export type InfoLabelsClasses = InfoLabelClasses;

/**
 * Valid slot/state keys for `InfoLabel` utility classes.
 */
export type InfoLabelClassKey = keyof InfoLabelClasses;

/**
 * Generate a utility class name for a given `InfoLabel` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getInfoLabelUtilityClass(slot: string): string {
  return generateUtilityClass(infoLabelName, slot);
}

/**
 * Utility class map for the `InfoLabel` component.
 */
const infoLabelClasses: InfoLabelClasses = generateUtilityClasses(
  infoLabelName,
  [
    "root",
    "label",
    "info",
    "button",
    "stack",
    "alert",
    "child",
    "disabled",
    "small",
    "medium",
  ] satisfies InfoLabelClassKey[]
);

export default infoLabelClasses;
