import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormCheckboxProps } from "./FormCheckbox";
import { FormCheckboxClassKey } from "./formCheckboxClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormCheckbox: FormCheckboxClassKey;
  }

  interface ComponentsPropsList {
    ForestFormCheckbox: Partial<FormCheckboxProps>;
  }

  interface Components {
    ForestFormCheckbox?: {
      defaultProps?: ComponentsPropsList["ForestFormCheckbox"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormCheckbox"];
      variants?: ComponentsVariants["ForestFormCheckbox"];
    };
  }
}
