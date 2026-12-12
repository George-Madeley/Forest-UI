import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import type { CoordinateFormat } from "../../utils/coordinates";
import { CoordinateFieldProps } from "./CoordinateField";
import { CoordinateFieldClassKey } from "./coordinateFieldClasses";

/**
 * Internal theme type without MUI component definitions.
 */
type Theme = Omit<MuiTheme, "components">;

/**
 * Theme augmentation for the abstract coordinate field wrapper.
 */
declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestCoordinateField: CoordinateFieldClassKey;
  }

  interface ComponentsPropsList {
    ForestCoordinateField: Partial<CoordinateFieldProps<CoordinateFormat>>;
  }

  interface Components {
    ForestCoordinateField?: {
      defaultProps?: ComponentsPropsList["ForestCoordinateField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestCoordinateField"];
      variants?: ComponentsVariants["ForestCoordinateField"];
    };
  }
}
