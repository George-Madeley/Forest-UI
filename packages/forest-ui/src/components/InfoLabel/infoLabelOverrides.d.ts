import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { InfoLabelProps } from "./InfoLabel";
import { InfoLabelClassKey } from "./infoLabelClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestInfoLabel: InfoLabelClassKey;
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
