import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FileDropZoneProps } from "./FileDropZone";
import { FileDropZoneClassKey } from "./fileDropZoneClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestFileDropZone` slots for `theme.components` styling.
     */
    ForestFileDropZone: FileDropZoneClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `FileDropZone` component via
     * `theme.components.ForestFileDropZone.defaultProps`.
     */
    ForestFileDropZone: Partial<FileDropZoneProps>;
  }

  interface Components {
    ForestFileDropZone?: {
      defaultProps?: ComponentsPropsList["ForestFileDropZone"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFileDropZone"];
      variants?: ComponentsVariants["ForestFileDropZone"];
    };
  }
}
