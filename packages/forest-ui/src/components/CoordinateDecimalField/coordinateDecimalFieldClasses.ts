import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * A stable component name for the themed decimal field.
 */
export const coordinateDecimalFieldName =
  "ForestCoordinateDecimalField" as const;

/**
 * CSS slot names for the decimal coordinate field.
 */
export interface CoordinateDecimalFieldClasses {
  /**
   * Root slot.
   */
  root: string;
  /**
   * Input slot.
   */
  input: string;
}

/**
 * Valid slot keys for `CoordinateDecimalField` utility classes.
 */
export type CoordinateDecimalFieldClassKey =
  keyof CoordinateDecimalFieldClasses;

/**
 * Returns the generated utility class for the given slot.
 *
 * @param slot - The slot name.
 * @returns The generated utility class name.
 */
export function getCoordinateDecimalFieldUtilityClass(slot: string): string {
  return generateUtilityClass(coordinateDecimalFieldName, slot);
}

/**
 * Utility class map for the decimal coordinate field.
 */
const coordinateDecimalFieldClasses: CoordinateDecimalFieldClasses =
  generateUtilityClasses(coordinateDecimalFieldName, ["root", "input"]);

export default coordinateDecimalFieldClasses;
