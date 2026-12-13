import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormCoordinateFieldProps } from "./FormCoordinateField";
import { FormCoordinateFieldClassKey } from "./formCoordinateFieldClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormCoordinateField: FormCoordinateFieldClassKey;
  }

  interface ComponentsPropsList {
    ForestFormCoordinateField: Partial<FormCoordinateFieldProps>;
  }

  interface Components {
    ForestFormCoordinateField?: {
      defaultProps?: ComponentsPropsList["ForestFormCoordinateField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormCoordinateField"];
      variants?: ComponentsVariants["ForestFormCoordinateField"];
    };
  }
}
