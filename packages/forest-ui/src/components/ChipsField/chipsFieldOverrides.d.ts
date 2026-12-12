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
    ForestChipsField: ChipsFieldClassKey;
  }

  interface ComponentsPropsList {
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
