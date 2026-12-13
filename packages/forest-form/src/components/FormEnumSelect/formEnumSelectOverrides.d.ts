import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormEnumSelectProps } from "./FormEnumSelect";
import { FormEnumSelectClassKey } from "./formEnumSelectClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormEnumSelect: FormEnumSelectClassKey;
  }

  interface ComponentsPropsList {
    ForestFormEnumSelect: Partial<FormEnumSelectProps>;
  }

  interface Components {
    ForestFormEnumSelect?: {
      defaultProps?: ComponentsPropsList["ForestFormEnumSelect"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormEnumSelect"];
      variants?: ComponentsVariants["ForestFormEnumSelect"];
    };
  }
}
