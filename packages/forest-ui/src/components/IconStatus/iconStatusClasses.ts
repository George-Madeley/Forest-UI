import generateUtilityClasses from "@mui/utils/generateUtilityClasses";
import generateUtilityClass from "@mui/utils/generateUtilityClass";

export const iconStatusName = "ForestIconStatus" as const;

/**
 * HTML/CSS classes to access parts of the `IconStatus` component
 */
export interface IconStatusClasses {
  /**
   * The root of the `IconStatus` component
   */
  root: string;
  /**
   * The container of the `IconStatus` icon container
   */
  icon: string;
  /**
   * The container of the `IconStatus` content container which wraps the heading
   * and caption containers
   */
  content: string;
  /**
   * The container of the `IconStatus` heading container
   */
  heading: string;
  /**
   * The container of the `IconStatus` caption container
   */
  caption: string;
  /**
   * The root of the `IconStatus` component if the `disabled` prop is set
   */
  disabled: string;
  /**
   * The root of the `IconStatus` component if the `size` is small
   */
  small: string;
  /**
   * The root of the `IconStatus` component if the `size` is medium
   */
  medium: string;
}

export type IconStatusClassKey = keyof IconStatusClasses;

export function getIconButtonUtilityClass(slot: string): string {
  return generateUtilityClass(iconStatusName, slot);
}

const iconStatusClasses: IconStatusClasses = generateUtilityClasses(
  iconStatusName,
  [
    "root",
    "icon",
    "content",
    "heading",
    "caption",
    "disabled",
    "small",
    "medium",
  ] satisfies IconStatusClassKey[]
);

export default iconStatusClasses;
