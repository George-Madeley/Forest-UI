import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { LinkProps } from "./Link";
import { LinkClassKey } from "./linkClasses";

/**
 * Internal theme type with the MUI component map removed, used to type
 * `styleOverrides` for the themed `Link` component.
 */
type Theme = Omit<MuiTheme, "components">;

/**
 * Theme augmentation for the `Link` component.
 */
declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestLink: LinkClassKey;
  }

  interface ComponentsPropsList {
    ForestLink: Partial<LinkProps>;
  }

  interface Components {
    ForestLink?: {
      defaultProps?: ComponentsPropsList["ForestLink"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestLink"];
      variants?: ComponentsVariants["ForestLink"];
    };
  }
}
