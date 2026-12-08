import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { PromptThemeProps } from "./PromptDialog";
import { PromptDialogClassKey } from "./promptDialogClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestPromptDialog` slots for `theme.components` styling.
     */
    ForestPromptDialog: PromptDialogClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default options of the `PromptDialog`, applied via
     * `theme.components.ForestPromptDialog.defaultProps`.
     */
    ForestPromptDialog: Partial<PromptThemeProps>;
  }

  interface Components {
    ForestPromptDialog?: {
      defaultProps?: ComponentsPropsList["ForestPromptDialog"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestPromptDialog"];
      variants?: ComponentsVariants["ForestPromptDialog"];
    };
  }
}
