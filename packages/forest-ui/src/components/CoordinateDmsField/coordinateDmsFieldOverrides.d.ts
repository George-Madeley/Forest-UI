import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { CoordinateDMSFieldProps } from "./CoordinateDMSField";

/**
 * Internal theme type without MUI component definitions.
 */
type Theme = Omit<MuiTheme, "components">;

/**
 * Theme augmentation for the DMS coordinate field.
 */
declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestCoordinateDMSField: "root" | "input";
  }

  interface ComponentsPropsList {
    ForestCoordinateDMSField: Partial<CoordinateDMSFieldProps>;
  }

  interface Components {
    ForestCoordinateDMSField?: {
      defaultProps?: ComponentsPropsList["ForestCoordinateDMSField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestCoordinateDMSField"];
      variants?: ComponentsVariants["ForestCoordinateDMSField"];
    };
  }
}
