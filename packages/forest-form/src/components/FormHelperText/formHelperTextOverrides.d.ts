import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormHelperTextProps } from "./FormHelperText";
import { FormHelperTextClassKey } from "./formHelperTextClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormHelperText: FormHelperTextClassKey;
  }

  interface ComponentsPropsList {
    ForestFormHelperText: Partial<FormHelperTextProps>;
  }

  interface Components {
    ForestFormHelperText?: {
      defaultProps?: ComponentsPropsList["ForestFormHelperText"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormHelperText"];
      variants?: ComponentsVariants["ForestFormHelperText"];
    };
  }
}
