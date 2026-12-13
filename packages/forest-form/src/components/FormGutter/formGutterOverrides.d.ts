import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormGutterProps } from "./FormGutter";
import { FormGutterClassKey } from "./formGutterClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormGutter: FormGutterClassKey;
  }

  interface ComponentsPropsList {
    ForestFormGutter: Partial<FormGutterProps>;
  }

  interface Components {
    ForestFormGutter?: {
      defaultProps?: ComponentsPropsList["ForestFormGutter"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormGutter"];
      variants?: ComponentsVariants["ForestFormGutter"];
    };
  }
}
