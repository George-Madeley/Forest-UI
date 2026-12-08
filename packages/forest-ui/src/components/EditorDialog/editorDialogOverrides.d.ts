import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { EditorThemeProps } from "./EditorDialog";
import { EditorDialogClassKey } from "./editorDialogClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestEditorDialog` slots for `theme.components` styling.
     */
    ForestEditorDialog: EditorDialogClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default options of the `EditorDialog`, applied via
     * `theme.components.ForestEditorDialog.defaultProps`.
     */
    ForestEditorDialog: Partial<EditorThemeProps>;
  }

  interface Components {
    ForestEditorDialog?: {
      defaultProps?: ComponentsPropsList["ForestEditorDialog"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestEditorDialog"];
      variants?: ComponentsVariants["ForestEditorDialog"];
    };
  }
}
