import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { ProgressDialogProps } from "./ProgressDialog";
import { ProgressDialogClassKey } from "./progressDialogClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestProgressDialog` slots for `theme.components` styling.
     */
    ForestProgressDialog: ProgressDialogClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default options of the `ProgressDialog`, applied via
     * `theme.components.ForestProgressDialog.defaultProps`.
     */
    ForestProgressDialog: Partial<ProgressDialogProps>;
  }

  interface Components {
    ForestProgressDialog?: {
      defaultProps?: ComponentsPropsList["ForestProgressDialog"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestProgressDialog"];
      variants?: ComponentsVariants["ForestProgressDialog"];
    };
  }
}
