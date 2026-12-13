import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormChipsFieldProps } from "./FormChipsField";
import { FormChipsFieldClassKey } from "./formChipsFieldClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormChipsField: FormChipsFieldClassKey;
  }

  interface ComponentsPropsList {
    ForestFormChipsField: Partial<FormChipsFieldProps>;
  }

  interface Components {
    ForestFormChipsField?: {
      defaultProps?: ComponentsPropsList["ForestFormChipsField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormChipsField"];
      variants?: ComponentsVariants["ForestFormChipsField"];
    };
  }
}
