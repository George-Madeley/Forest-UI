import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { PlateButtonProps } from "./plate-button";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestPlateButton` slots for `theme.components` styling
     * (`root`, `icon`).
     */
    ForestPlateButton: "root" | "icon";
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `PlateButton` component via
     * `theme.components.ForestPlateButton.defaultProps`.
     */
    ForestPlateButton: Partial<PlateButtonProps>;
  }

  interface Components {
    ForestPlateButton?: {
      defaultProps?: ComponentsPropsList["ForestPlateButton"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestPlateButton"];
      variants?: ComponentsVariants["ForestPlateButton"];
    };
  }
}
