import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { MacAddressFieldProps } from "./MacAddressField";
import { MacAddressFieldClassKey } from "./macAddressFieldClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestMacAddressField` slots for `theme.components` styling.
     */
    ForestMacAddressField: MacAddressFieldClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `MacAddressField` component via
     * `theme.components.ForestMacAddressField.defaultProps`.
     */
    ForestMacAddressField: Partial<MacAddressFieldProps>;
  }

  interface Components {
    ForestMacAddressField?: {
      defaultProps?: ComponentsPropsList["ForestMacAddressField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestMacAddressField"];
      variants?: ComponentsVariants["ForestMacAddressField"];
    };
  }
}
