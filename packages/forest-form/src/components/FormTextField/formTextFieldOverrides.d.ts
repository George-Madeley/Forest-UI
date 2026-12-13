import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormTextFieldProps } from "./FormTextField";
import { FormTextFieldClassKey } from "./formTextFieldClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormTextField: FormTextFieldClassKey;
  }

  interface ComponentsPropsList {
    ForestFormTextField: Partial<FormTextFieldProps>;
  }

  interface Components {
    ForestFormTextField?: {
      defaultProps?: ComponentsPropsList["ForestFormTextField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormTextField"];
      variants?: ComponentsVariants["ForestFormTextField"];
    };
  }
}
