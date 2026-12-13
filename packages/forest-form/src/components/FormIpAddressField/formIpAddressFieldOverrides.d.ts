import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormIpAddressFieldProps } from "./FormIpAddressField";
import { FormIpAddressFieldClassKey } from "./formIpAddressFieldClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormIpAddressField: FormIpAddressFieldClassKey;
  }

  interface ComponentsPropsList {
    ForestFormIpAddressField: Partial<FormIpAddressFieldProps>;
  }

  interface Components {
    ForestFormIpAddressField?: {
      defaultProps?: ComponentsPropsList["ForestFormIpAddressField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormIpAddressField"];
      variants?: ComponentsVariants["ForestFormIpAddressField"];
    };
  }
}
