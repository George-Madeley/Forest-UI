import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * Component name for the DDM field.
 */
export const coordinateDDMFieldName = "ForestCoordinateDDMField" as const;

/**
 * Slot names for the DDM field.
 */
export interface CoordinateDDMFieldClasses {
  /**
   * Root slot.
   */
  root: string;
  /**
   * Text input slot.
   */
  input: string;
}

/**
 * Valid slot keys for `CoordinateDDMField` utility classes.
 */
export type CoordinateDDMFieldClassKey = keyof CoordinateDDMFieldClasses;

/**
 * Returns the generated utility class for a slot.
 *
 * @param slot - Slot name.
 * @returns Generated utility class name.
 */
export function getCoordinateDDMFieldUtilityClass(slot: string): string {
  return generateUtilityClass(coordinateDDMFieldName, slot);
}

/**
 * Utility class map for the DDM field.
 */
const coordinateDDMFieldClasses: CoordinateDDMFieldClasses =
  generateUtilityClasses(coordinateDDMFieldName, ["root", "input"]);

export default coordinateDDMFieldClasses;
