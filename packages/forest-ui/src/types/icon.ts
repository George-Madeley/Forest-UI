import { OverridableComponent } from "@mui/material/OverridableComponent";
import { SvgIconTypeMap } from "@mui/material/SvgIcon";

/**
 * Type of the MUI Icon
 */
export type Icon = OverridableComponent<SvgIconTypeMap<object, "svg">> & {
  muiName: string;
};
