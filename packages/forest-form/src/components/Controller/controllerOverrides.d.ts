import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { ControllerProps } from "./Controller";
import { ControllerClassKey } from "./controllerClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestController: ControllerClassKey;
  }

  interface ComponentsPropsList {
    ForestController: Partial<ControllerProps>;
  }

  interface Components {
    ForestController?: {
      defaultProps?: ComponentsPropsList["ForestController"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestController"];
      variants?: ComponentsVariants["ForestController"];
    };
  }
}
