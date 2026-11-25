import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { PlaceholderProps } from "./Placeholder";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestPlaceholder` slots for `theme.components` styling (`root`).
     */
    ForestPlaceholder: "root";
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `Placeholder` component via
     * `theme.components.ForestPlaceholder.defaultProps`.
     */
    ForestPlaceholder: Partial<PlaceholderProps>;
  }

  interface Components {
    ForestPlaceholder?: {
      defaultProps?: ComponentsPropsList["ForestPlaceholder"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestPlaceholder"];
      variants?: ComponentsVariants["ForestPlaceholder"];
    };
  }
}
