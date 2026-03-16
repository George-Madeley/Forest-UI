import generateUtilityClass from "@mui/utils/generateUtilityClass";
import generateUtilityClasses from "@mui/utils/generateUtilityClasses";

export const awesomeIconName = "ForestAwesomeIcon" as const;

/**
 * HTML/CSS classes to access parts of the `AwesomeIcon` component
 */
export interface AwesomeIconClasses {
  /**
   * The root of the `AwesomeIcon` component
   */
  root: string;
}

export type AwesomeIconClassKey = keyof AwesomeIconClasses;

export function getAwesomeIconUtilityClass(slot: string): string {
  return generateUtilityClass(awesomeIconName, slot);
}

const awesomeIconClasses: AwesomeIconClasses = generateUtilityClasses(
  awesomeIconName,
  ["root"] satisfies AwesomeIconClassKey[]
);

export default awesomeIconClasses;
