import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormEnumToggleButtonGroupProps } from "./FormEnumToggleButtonGroup";
import { FormEnumToggleButtonGroupClassKey } from "./formEnumToggleButtonGroupClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormEnumToggleButtonGroup: FormEnumToggleButtonGroupClassKey;
  }

  interface ComponentsPropsList {
    ForestFormEnumToggleButtonGroup: Partial<FormEnumToggleButtonGroupProps>;
  }

  interface Components {
    ForestFormEnumToggleButtonGroup?: {
      defaultProps?: ComponentsPropsList["ForestFormEnumToggleButtonGroup"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormEnumToggleButtonGroup"];
      variants?: ComponentsVariants["ForestFormEnumToggleButtonGroup"];
    };
  }
}
