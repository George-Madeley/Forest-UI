import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormCheckboxGroupProps } from "./FormCheckboxGroup";
import { FormCheckboxGroupClassKey } from "./formCheckboxGroupClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormCheckboxGroup: FormCheckboxGroupClassKey;
  }

  interface ComponentsPropsList {
    ForestFormCheckboxGroup: Partial<FormCheckboxGroupProps>;
  }

  interface Components {
    ForestFormCheckboxGroup?: {
      defaultProps?: ComponentsPropsList["ForestFormCheckboxGroup"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormCheckboxGroup"];
      variants?: ComponentsVariants["ForestFormCheckboxGroup"];
    };
  }
}
