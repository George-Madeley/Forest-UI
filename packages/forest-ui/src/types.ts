import { OverridableComponent } from "@mui/material/OverridableComponent";
import { SvgIconTypeMap } from "@mui/material/SvgIcon";

/**
 * Type union of all the serializable types
 */
export type Serializable =
  | string
  | object
  | number
  | boolean
  | bigint
  | null
  | undefined;

/**
 * Type of the MUI Icon
 */
export type Icon = OverridableComponent<SvgIconTypeMap<object, "svg">> & {
  muiName: string;
};
