import generateUtilityClass from "@mui/material/generateUtilityClass";
import generateUtilityClasses from "@mui/material/generateUtilityClasses";

/**
 * The component name used for theming, generating utility classes, and
 * registering theme overrides.
 */
export const fileDropZoneName = "ForestFileDropZone" as const;

/**
 * HTML/CSS classes to access parts of the `FileDropZone` component
 */
export interface FileDropZoneClasses {
  /**
   * The root of the drop zone
   */
  root: string;
  /**
   * The root when it renders the tile, with no children
   */
  tile: string;
  /**
   * The tile's icon
   */
  icon: string;
  /**
   * The tile's text
   */
  label: string;
  /**
   * The tile's FileButton
   */
  button: string;
  /**
   * The overlay shown over the children while files are dragged over
   */
  overlay: string;
  /**
   * The root while files are dragged over it
   */
  dragOver: string;
  /**
   * The root when disabled
   */
  disabled: string;
}

/**
 * Valid slot/state keys for `FileDropZone` utility classes.
 */
export type FileDropZoneClassKey = keyof FileDropZoneClasses;

/**
 * Generate a utility class name for a given `FileDropZone` slot.
 * @param slot - The slot name to generate a class for.
 * @returns The generated utility class name.
 */
export function getFileDropZoneUtilityClass(slot: string): string {
  return generateUtilityClass(fileDropZoneName, slot);
}

/**
 * Utility class map for the `FileDropZone` component.
 */
const fileDropZoneClasses: FileDropZoneClasses = generateUtilityClasses(
  fileDropZoneName,
  [
    "root",
    "tile",
    "icon",
    "label",
    "button",
    "overlay",
    "dragOver",
    "disabled",
  ] satisfies FileDropZoneClassKey[]
);

export default fileDropZoneClasses;
