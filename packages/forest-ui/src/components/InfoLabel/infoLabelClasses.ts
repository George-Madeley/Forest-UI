import generateUtilityClass from "@mui/utils/generateUtilityClass";
import generateUtilityClasses from "@mui/utils/generateUtilityClasses";

export const infoLabelName = "ForestInfoLabel" as const;

/**
 * HTML/CSS classes to access parts of the `InfoLabel` component
 */
export interface InfoLabelsClasses {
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

export type InfoLabelClassKey = keyof InfoLabelsClasses;

export function getInfoLabelUtilityClass(slot: string): string {
  return generateUtilityClass(infoLabelName, slot);
}

const infoLabelClasses: InfoLabelsClasses = generateUtilityClasses(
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
