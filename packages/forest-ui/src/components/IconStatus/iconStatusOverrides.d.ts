import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { IconStatusProps } from "./IconStatus";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestIconStatus: "root" | "heading" | "caption" | "icon";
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
