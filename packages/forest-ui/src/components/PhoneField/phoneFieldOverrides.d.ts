import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { PhoneFieldProps } from "./phone-field";
import { PhoneFieldClassKey } from "./phoneFieldClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestPhoneField` slots for `theme.components` styling.
     */
    ForestPhoneField: PhoneFieldClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `PhoneField` component via
     * `theme.components.ForestPhoneField.defaultProps`.
     */
    ForestPhoneField: Partial<PhoneFieldProps>;
  }

  interface Components {
    ForestPhoneField?: {
      defaultProps?: ComponentsPropsList["ForestPhoneField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestPhoneField"];
      variants?: ComponentsVariants["ForestPhoneField"];
    };
  }
}
