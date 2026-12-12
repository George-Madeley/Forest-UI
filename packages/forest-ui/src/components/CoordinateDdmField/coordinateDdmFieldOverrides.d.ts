import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { CoordinateDdmFieldProps } from "./CoordinateDdmField";
import { CoordinateDDMFieldClassKey } from "./coordinateDdmFieldClasses";

/**
 * Internal theme type without MUI component definitions.
 */
type Theme = Omit<MuiTheme, "components">;

/**
 * Theme augmentation for the DDM coordinate field.
 */
declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestCoordinateDDMField: CoordinateDDMFieldClassKey;
  }

  interface ComponentsPropsList {
    ForestCoordinateDDMField: Partial<CoordinateDdmFieldProps>;
  }

  interface Components {
    ForestCoordinateDDMField?: {
      defaultProps?: ComponentsPropsList["ForestCoordinateDDMField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestCoordinateDDMField"];
      variants?: ComponentsVariants["ForestCoordinateDDMField"];
    };
  }
}
