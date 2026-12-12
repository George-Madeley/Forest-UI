import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { ThemeSwitcherProps } from "./ThemeSwitcher";
import { ThemeSwitcherClassKey } from "./themeSwitcherClasses";

/**
 * Internal theme type with the MUI component map removed, used to type
 * `styleOverrides` for the themed `ThemeSwitcher` component.
 */
type Theme = Omit<MuiTheme, "components">;

/**
 * Theme augmentation for the `ThemeSwitcher` component.
 */
declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestThemeSwitcher: ThemeSwitcherClassKey;
  }

  interface ComponentsPropsList {
    ForestThemeSwitcher: Partial<ThemeSwitcherProps>;
  }

  interface Components {
    ForestThemeSwitcher?: {
      defaultProps?: ComponentsPropsList["ForestThemeSwitcher"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestThemeSwitcher"];
      variants?: ComponentsVariants["ForestThemeSwitcher"];
    };
  }
}
