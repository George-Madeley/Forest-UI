import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { ChipsFieldProps } from "./ChipsField";
import { ChipsFieldClassKey } from "./chipsFieldClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestChipsField` slots for `theme.components` styling.
     */
    ForestChipsField: ChipsFieldClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `ChipsField` component via
     * `theme.components.ForestChipsField.defaultProps`.
     */
    ForestChipsField: Partial<ChipsFieldProps>;
  }

  interface Components {
    ForestChipsField?: {
      defaultProps?: ComponentsPropsList["ForestChipsField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestChipsField"];
      variants?: ComponentsVariants["ForestChipsField"];
    };
  }
}
