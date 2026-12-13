import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormMacAddressFieldProps } from "./FormMacAddressField";
import { FormMacAddressFieldClassKey } from "./formMacAddressFieldClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormMacAddressField: FormMacAddressFieldClassKey;
  }

  interface ComponentsPropsList {
    ForestFormMacAddressField: Partial<FormMacAddressFieldProps>;
  }

  interface Components {
    ForestFormMacAddressField?: {
      defaultProps?: ComponentsPropsList["ForestFormMacAddressField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormMacAddressField"];
      variants?: ComponentsVariants["ForestFormMacAddressField"];
    };
  }
}
