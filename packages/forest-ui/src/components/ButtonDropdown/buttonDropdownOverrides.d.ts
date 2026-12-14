import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { ButtonDropdownProps } from "./ButtonDropdown";

/**
 * Internal theme type with the MUI component map removed, used to type
 * `styleOverrides` for the themed `ButtonDropdown` component.
 */
type Theme = Omit<MuiTheme, "components">;

/**
 * Theme augmentation for the `ButtonDropdown` component.
 */
declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestButtonDropdown` slots for `theme.components` styling
     * (`root`, `button`, `toggle`, `menu`, `menuItem`, `iconOnly`).
     */
    ForestButtonDropdown:
      | "root"
      | "button"
      | "toggle"
      | "menu"
      | "menuItem"
      | "iconOnly";
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `ButtonDropdown` component via
     * `theme.components.ForestButtonDropdown.defaultProps`.
     */
    ForestButtonDropdown: Partial<ButtonDropdownProps>;
  }

  interface Components {
    ForestButtonDropdown?: {
      defaultProps?: ComponentsPropsList["ForestButtonDropdown"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestButtonDropdown"];
      variants?: ComponentsVariants["ForestButtonDropdown"];
    };
  }
}
