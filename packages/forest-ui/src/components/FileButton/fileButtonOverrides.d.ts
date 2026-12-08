import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FileButtonProps } from "./FileButton";
import { FileButtonClassKey } from "./fileButtonClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestFileButton` slots for `theme.components` styling.
     */
    ForestFileButton: FileButtonClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `FileButton` component via
     * `theme.components.ForestFileButton.defaultProps`.
     */
    ForestFileButton: Partial<FileButtonProps>;
  }

  interface Components {
    ForestFileButton?: {
      defaultProps?: ComponentsPropsList["ForestFileButton"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFileButton"];
      variants?: ComponentsVariants["ForestFileButton"];
    };
  }
}
