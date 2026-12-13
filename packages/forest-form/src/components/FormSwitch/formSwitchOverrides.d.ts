import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormSwitchProps } from "./FormSwitch";
import { FormSwitchClassKey } from "./formSwitchClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormSwitch: FormSwitchClassKey;
  }

  interface ComponentsPropsList {
    ForestFormSwitch: Partial<FormSwitchProps>;
  }

  interface Components {
    ForestFormSwitch?: {
      defaultProps?: ComponentsPropsList["ForestFormSwitch"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormSwitch"];
      variants?: ComponentsVariants["ForestFormSwitch"];
    };
  }
}
