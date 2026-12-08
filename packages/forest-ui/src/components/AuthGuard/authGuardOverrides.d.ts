import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { AuthGuardProps } from "./AuthGuard";
import { AuthGuardClassKey } from "./authGuardClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestAuthGuard` slots for `theme.components` styling.
     */
    ForestAuthGuard: AuthGuardClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `AuthGuard` component via
     * `theme.components.ForestAuthGuard.defaultProps`.
     */
    ForestAuthGuard: Partial<AuthGuardProps>;
  }

  interface Components {
    ForestAuthGuard?: {
      defaultProps?: ComponentsPropsList["ForestAuthGuard"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestAuthGuard"];
      variants?: ComponentsVariants["ForestAuthGuard"];
    };
  }
}
