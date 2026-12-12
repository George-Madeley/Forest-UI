import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * Thematic component name for the abstract coordinate field.
 */
export const coordinateFieldName = "ForestCoordinateField" as const;

/**
 * Class slots for the abstract coordinate field.
 */
export interface CoordinateFieldClasses {
  /**
   * Root slot.
   */
  root: string;
}

/**
 * Valid slot keys for `CoordinateField` utility classes.
 */
export type CoordinateFieldClassKey = keyof CoordinateFieldClasses;

/**
 * Returns the generated class name for a field slot.
 *
 * @param slot - The slot name.
 * @returns The generated utility class.
 */
export function getCoordinateFieldUtilityClass(slot: string): string {
  return generateUtilityClass(coordinateFieldName, slot);
}

/**
 * Utility class map for the abstract coordinate field.
 */
const coordinateFieldClasses: CoordinateFieldClasses = generateUtilityClasses(
  coordinateFieldName,
  ["root"]
);

export default coordinateFieldClasses;
