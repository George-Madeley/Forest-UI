import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { IconStatusProps } from "./IconStatus";
import { IconStatusClassKey } from "./iconStatusClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestIconStatus: IconStatusClassKey;
  }

  interface ComponentsPropsList {
    ForestIconStatus: Partial<IconStatusProps>;
  }

  interface Components {
    ForestIconStatus?: {
      defaultProps?: ComponentsPropsList["ForestIconStatus"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestIconStatus"];
      variants?: ComponentsVariants["ForestIconStatus"];
    };
  }
}
