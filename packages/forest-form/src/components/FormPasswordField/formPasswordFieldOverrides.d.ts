import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormPasswordFieldProps } from "./FormPasswordField";
import { FormPasswordFieldClassKey } from "./formPasswordFieldClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormPasswordField: FormPasswordFieldClassKey;
  }

  interface ComponentsPropsList {
    ForestFormPasswordField: Partial<FormPasswordFieldProps>;
  }

  interface Components {
    ForestFormPasswordField?: {
      defaultProps?: ComponentsPropsList["ForestFormPasswordField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormPasswordField"];
      variants?: ComponentsVariants["ForestFormPasswordField"];
    };
  }
}
