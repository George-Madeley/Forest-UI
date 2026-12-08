import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { ConfirmThemeProps } from "./ConfirmDialog";
import { ConfirmDialogClassKey } from "./confirmDialogClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestConfirmDialog` slots for `theme.components` styling.
     */
    ForestConfirmDialog: ConfirmDialogClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default options of the `ConfirmDialog`, applied via
     * `theme.components.ForestConfirmDialog.defaultProps`.
     */
    ForestConfirmDialog: Partial<ConfirmThemeProps>;
  }

  interface Components {
    ForestConfirmDialog?: {
      defaultProps?: ComponentsPropsList["ForestConfirmDialog"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestConfirmDialog"];
      variants?: ComponentsVariants["ForestConfirmDialog"];
    };
  }
}
