import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { AccountProps } from "./Account";
import { AccountClassKey } from "./accountClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestAccount` slots for `theme.components` styling.
     */
    ForestAccount: AccountClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `Account` component via
     * `theme.components.ForestAccount.defaultProps`.
     */
    ForestAccount: Partial<AccountProps>;
  }

  interface Components {
    ForestAccount?: {
      defaultProps?: ComponentsPropsList["ForestAccount"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestAccount"];
      variants?: ComponentsVariants["ForestAccount"];
    };
  }
}
