import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormControllerProps } from "./FormController";
import { FormControllerClassKey } from "./formControllerClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormController: FormControllerClassKey;
  }

  interface ComponentsPropsList {
    ForestFormController: Partial<FormControllerProps>;
  }

  interface Components {
    ForestFormController?: {
      defaultProps?: ComponentsPropsList["ForestFormController"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormController"];
      variants?: ComponentsVariants["ForestFormController"];
    };
  }
}
