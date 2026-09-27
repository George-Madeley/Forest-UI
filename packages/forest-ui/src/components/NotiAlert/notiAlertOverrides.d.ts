import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { NotiAlertProps } from "./noti-alert";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestNotiAlert` slots for `theme.components` styling
     * (`root`, `content`, `actions`, `closeButton`).
     */
    ForestNotiAlert: "root" | "content" | "actions" | "closeButton";
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `NotiAlert` component via
     * `theme.components.ForestNotiAlert.defaultProps`.
     */
    ForestNotiAlert: Partial<NotiAlertProps>;
  }

  interface Components {
    ForestNotiAlert?: {
      defaultProps?: ComponentsPropsList["ForestNotiAlert"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestNotiAlert"];
      variants?: ComponentsVariants["ForestNotiAlert"];
    };
  }
}
