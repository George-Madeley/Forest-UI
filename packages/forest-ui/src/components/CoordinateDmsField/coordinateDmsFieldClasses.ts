import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * Component name for the DMS field.
 */
export const coordinateDMSFieldName = "ForestCoordinateDMSField" as const;

/**
 * Class slots for the DMS field.
 */
export interface CoordinateDMSFieldClasses {
  /**
   * Root container slot.
   */
  root: string;
  /**
   * Input slot.
   */
  input: string;
}

/**
 * Valid slot keys for `CoordinateDMSField` utility classes.
 */
export type CoordinateDMSFieldClassKey = keyof CoordinateDMSFieldClasses;

/**
 * Returns a themed utility class for a given slot name.
 *
 * @param slot - The slot name.
 * @returns Generated utility class name.
 */
export function getCoordinateDMSFieldUtilityClass(slot: string): string {
  return generateUtilityClass(coordinateDMSFieldName, slot);
}

/**
 * Utility class map for the DMS field.
 */
const coordinateDMSFieldClasses: CoordinateDMSFieldClasses =
  generateUtilityClasses(coordinateDMSFieldName, ["root", "input"]);

export default coordinateDMSFieldClasses;
