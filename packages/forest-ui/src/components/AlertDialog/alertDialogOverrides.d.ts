import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { AlertThemeProps } from "./AlertDialog";
import { AlertDialogClassKey } from "./alertDialogClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestAlertDialog` slots for `theme.components` styling.
     */
    ForestAlertDialog: AlertDialogClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default options of the `AlertDialog`, applied via
     * `theme.components.ForestAlertDialog.defaultProps`.
     */
    ForestAlertDialog: Partial<AlertThemeProps>;
  }

  interface Components {
    ForestAlertDialog?: {
      defaultProps?: ComponentsPropsList["ForestAlertDialog"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestAlertDialog"];
      variants?: ComponentsVariants["ForestAlertDialog"];
    };
  }
}
