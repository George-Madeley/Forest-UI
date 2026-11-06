import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { ToggleFormProps } from "./ToggleForm";

/**
 * Internal theme type with the MUI component map removed, used to type
 * `styleOverrides` for the themed `ToggleForm` component.
 */
type Theme = Omit<MuiTheme, "components">;

/**
 * Theme augmentation for the `ToggleForm` component.
 */
declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestToggleForm:
      | "root"
      | "collapse"
      | "content"
      | "standard"
      | "outlined"
      | "sectioned";
  }

  interface ComponentsPropsList {
    ForestToggleForm: Partial<ToggleFormProps>;
  }

  interface Components {
    ForestToggleForm?: {
      defaultProps?: ComponentsPropsList["ForestToggleForm"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestToggleForm"];
      variants?: ComponentsVariants["ForestToggleForm"];
    };
  }
}
