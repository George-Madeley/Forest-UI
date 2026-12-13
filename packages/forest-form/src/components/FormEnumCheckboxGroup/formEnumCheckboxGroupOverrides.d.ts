import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormEnumCheckboxGroupProps } from "./FormEnumCheckboxGroup";
import { FormEnumCheckboxGroupClassKey } from "./formEnumCheckboxGroupClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormEnumCheckboxGroup: FormEnumCheckboxGroupClassKey;
  }

  interface ComponentsPropsList {
    ForestFormEnumCheckboxGroup: Partial<FormEnumCheckboxGroupProps>;
  }

  interface Components {
    ForestFormEnumCheckboxGroup?: {
      defaultProps?: ComponentsPropsList["ForestFormEnumCheckboxGroup"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormEnumCheckboxGroup"];
      variants?: ComponentsVariants["ForestFormEnumCheckboxGroup"];
    };
  }
}
