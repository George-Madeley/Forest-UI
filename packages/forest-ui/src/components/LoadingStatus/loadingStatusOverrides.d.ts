import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { LoadingStatusProps } from "./LoadingStatus";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestLoadingStatus` slots for `theme.components` styling.
     */
    ForestLoadingStatus: "root" | "progress" | "value";
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `LoadingStatus` component via
     * `theme.components.ForestLoadingStatus.defaultProps`.
     */
    ForestLoadingStatus: Partial<LoadingStatusProps>;
  }

  interface Components {
    ForestLoadingStatus?: {
      defaultProps?: ComponentsPropsList["ForestLoadingStatus"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestLoadingStatus"];
      variants?: ComponentsVariants["ForestLoadingStatus"];
    };
  }
}
