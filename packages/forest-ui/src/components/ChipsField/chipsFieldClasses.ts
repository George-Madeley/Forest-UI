import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const chipsFieldName = "ForestChipsField" as const;

/**
 * HTML/CSS classes to access parts of the `ChipsField` component.
 */
export interface ChipsFieldClasses {
  /**
   * The root element.
   */
  root: string;
  /**
   * Each chip.
   */
  chip: string;
}

/**
 * Valid slot/state keys for `ChipsField` utility classes.
 */
export type ChipsFieldClassKey = keyof ChipsFieldClasses;

/**
 * Generate a utility class name for a given `ChipsField` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getChipsFieldUtilityClass(slot: string): string {
  return generateUtilityClass(chipsFieldName, slot);
}

/**
 * Utility class map for the `ChipsField` component.
 */
const chipsFieldClasses: ChipsFieldClasses = generateUtilityClasses(
  chipsFieldName,
  ["root", "chip"] satisfies ChipsFieldClassKey[]
);

export default chipsFieldClasses;
