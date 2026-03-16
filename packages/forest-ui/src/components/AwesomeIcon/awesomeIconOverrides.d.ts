import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { ForestAwesomeIconProps } from "./AwesomeIcon";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestAwesomeIcon: "root" | "heading" | "caption" | "icon";
  }

  interface ComponentsPropsList {
    ForestAwesomeIcon: Partial<ForestAwesomeIconProps>;
  }

  interface Components {
    ForestAwesomeIcon?: {
      defaultProps?: ComponentsPropsList["ForestAwesomeIcon"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestAwesomeIcon"];
      variants?: ComponentsVariants["ForestAwesomeIcon"];
    };
  }
}
