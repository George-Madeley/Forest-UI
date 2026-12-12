import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { IpAddressFieldProps } from "./IpAddressField";
import { IpAddressFieldClassKey } from "./ipAddressFieldClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestIpAddressField` slots for `theme.components` styling.
     */
    ForestIpAddressField: IpAddressFieldClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `IpAddressField` component via
     * `theme.components.ForestIpAddressField.defaultProps`.
     */
    ForestIpAddressField: Partial<IpAddressFieldProps>;
  }

  interface Components {
    ForestIpAddressField?: {
      defaultProps?: ComponentsPropsList["ForestIpAddressField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestIpAddressField"];
      variants?: ComponentsVariants["ForestIpAddressField"];
    };
  }
}
