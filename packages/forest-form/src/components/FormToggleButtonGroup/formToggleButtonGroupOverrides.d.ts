import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormToggleButtonGroupProps } from "./FormToggleButtonGroup";
import { FormToggleButtonGroupClassKey } from "./formToggleButtonGroupClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormToggleButtonGroup: FormToggleButtonGroupClassKey;
  }

  interface ComponentsPropsList {
    ForestFormToggleButtonGroup: Partial<FormToggleButtonGroupProps>;
  }

  interface Components {
    ForestFormToggleButtonGroup?: {
      defaultProps?: ComponentsPropsList["ForestFormToggleButtonGroup"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormToggleButtonGroup"];
      variants?: ComponentsVariants["ForestFormToggleButtonGroup"];
    };
  }
}
