import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { NotiProviderProps } from "./NotiProvider";
import { NotiProviderClassKey } from "./notiProviderClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestNotiProvider` slots for `theme.components` styling.
     */
    ForestNotiProvider: NotiProviderClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `NotiProvider` component via
     * `theme.components.ForestNotiProvider.defaultProps`.
     */
    ForestNotiProvider: Partial<NotiProviderProps>;
  }

  interface Components {
    ForestNotiProvider?: {
      defaultProps?: ComponentsPropsList["ForestNotiProvider"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestNotiProvider"];
      variants?: ComponentsVariants["ForestNotiProvider"];
    };
  }
}
