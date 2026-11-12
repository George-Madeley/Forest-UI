import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { RemoteIconProps } from "./RemoteIcon";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestRemoteIcon: "root";
  }

  interface ComponentsPropsList {
    ForestRemoteIcon: Partial<RemoteIconProps>;
  }

  interface Components {
    ForestRemoteIcon?: {
      defaultProps?: ComponentsPropsList["ForestRemoteIcon"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestRemoteIcon"];
      variants?: ComponentsVariants["ForestRemoteIcon"];
    };
  }
}
