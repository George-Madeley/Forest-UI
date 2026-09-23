import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { CoordinateDecimalFieldProps } from "./CoordinateDecimalField";

/**
 * Internal theme type with the MUI component map removed.
 */
type Theme = Omit<MuiTheme, "components">;

/**
 * Theme augmentation for the decimal coordinate field.
 */
declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestCoordinateDecimalField: "root" | "input";
  }

  interface ComponentsPropsList {
    ForestCoordinateDecimalField: Partial<CoordinateDecimalFieldProps>;
  }

  interface Components {
    ForestCoordinateDecimalField?: {
      defaultProps?: ComponentsPropsList["ForestCoordinateDecimalField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestCoordinateDecimalField"];
      variants?: ComponentsVariants["ForestCoordinateDecimalField"];
    };
  }
}
