import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormPhoneFieldProps } from "./FormPhoneField";
import { FormPhoneFieldClassKey } from "./formPhoneFieldClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormPhoneField: FormPhoneFieldClassKey;
  }

  interface ComponentsPropsList {
    ForestFormPhoneField: Partial<FormPhoneFieldProps>;
  }

  interface Components {
    ForestFormPhoneField?: {
      defaultProps?: ComponentsPropsList["ForestFormPhoneField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormPhoneField"];
      variants?: ComponentsVariants["ForestFormPhoneField"];
    };
  }
}
