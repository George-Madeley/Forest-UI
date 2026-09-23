import generateUtilityClass from "@mui/utils/generateUtilityClass";
import generateUtilityClasses from "@mui/utils/generateUtilityClasses";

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
