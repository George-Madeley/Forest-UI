import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { CoordinateDmsFieldProps } from "./CoordinateDmsField";
import { CoordinateDMSFieldClassKey } from "./coordinateDmsFieldClasses";

/**
 * Internal theme type without MUI component definitions.
 */
type Theme = Omit<MuiTheme, "components">;

/**
 * Theme augmentation for the DMS coordinate field.
 */
declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestCoordinateDMSField: CoordinateDMSFieldClassKey;
  }

  interface ComponentsPropsList {
    ForestCoordinateDMSField: Partial<CoordinateDmsFieldProps>;
  }

  interface Components {
    ForestCoordinateDMSField?: {
      defaultProps?: ComponentsPropsList["ForestCoordinateDMSField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestCoordinateDMSField"];
      variants?: ComponentsVariants["ForestCoordinateDMSField"];
    };
  }
}
