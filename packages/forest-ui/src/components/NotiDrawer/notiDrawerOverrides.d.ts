import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { NotiDrawerProps } from "./noti-drawer";
import { NotiDrawerClassKey } from "./notiDrawerClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestNotiDrawer` slots for `theme.components` styling.
     */
    ForestNotiDrawer: NotiDrawerClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `NotiDrawer` component via
     * `theme.components.ForestNotiDrawer.defaultProps`.
     */
    ForestNotiDrawer: Partial<NotiDrawerProps>;
  }

  interface Components {
    ForestNotiDrawer?: {
      defaultProps?: ComponentsPropsList["ForestNotiDrawer"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestNotiDrawer"];
      variants?: ComponentsVariants["ForestNotiDrawer"];
    };
  }
}
