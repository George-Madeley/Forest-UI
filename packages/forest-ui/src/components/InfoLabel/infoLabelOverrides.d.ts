import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { InfoLabelProps } from "./InfoLabel";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestInfoLabel:
      | "stack"
      | "alert"
      | "root"
      | "label"
      | "info"
      | "button"
      | "child";
  }

  interface ComponentsPropsList {
    ForestInfoLabel: Partial<InfoLabelProps>;
  }

  interface Components {
    ForestInfoLabel?: {
      defaultProps?: ComponentsPropsList["ForestInfoLabel"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestInfoLabel"];
      variants?: ComponentsVariants["ForestInfoLabel"];
    };
  }
}
