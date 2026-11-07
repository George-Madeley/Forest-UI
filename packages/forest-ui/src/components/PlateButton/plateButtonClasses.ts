import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const plateButtonName = "ForestPlateButton" as const;

/**
 * HTML/CSS classes to access parts of the `PlateButton` component.
 */
export interface PlateButtonClasses {
  /**
   * The root `Button` element of the `PlateButton` component.
   */
  root: string;
}

/**
 * Valid slot/state keys for `PlateButton` utility classes.
 */
export type PlateButtonClassKey = keyof PlateButtonClasses;

/**
 * Generate a utility class name for a given `PlateButton` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getPlateButtonUtilityClass(slot: string): string {
  return generateUtilityClass(plateButtonName, slot);
}

/**
 * Utility class map for the `PlateButton` component.
 */
const plateButtonClasses: PlateButtonClasses = generateUtilityClasses(
  plateButtonName,
  ["root"] satisfies PlateButtonClassKey[]
);

export default plateButtonClasses;
