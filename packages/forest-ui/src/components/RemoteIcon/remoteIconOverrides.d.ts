import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { RemoteIconProps } from "./RemoteIcon";
import { RemoteIconClassKey } from "./remoteIconClasses";

/**
 * Internal theme type with the MUI component map removed, used to type
 * `styleOverrides` for the themed `RemoteIcon` component.
 */
type Theme = Omit<MuiTheme, "components">;

/**
 * Theme augmentation for the `RemoteIcon` component.
 */
declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestRemoteIcon: RemoteIconClassKey;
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
