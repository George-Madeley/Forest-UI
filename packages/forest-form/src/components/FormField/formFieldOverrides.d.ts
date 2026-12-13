import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormFieldProps } from "./FormField";
import { FormFieldClassKey } from "./formFieldClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormField: FormFieldClassKey;
  }

  interface ComponentsPropsList {
    ForestFormField: Partial<FormFieldProps>;
  }

  interface Components {
    ForestFormField?: {
      defaultProps?: ComponentsPropsList["ForestFormField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormField"];
      variants?: ComponentsVariants["ForestFormField"];
    };
  }
}
