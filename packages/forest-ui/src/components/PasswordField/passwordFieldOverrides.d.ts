import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { PasswordFieldProps } from "./password-field";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    /**
     * Registers `ForestPasswordField` slots for `theme.components` styling
     * (`root`, `input`, `strength`, `segment`, `helperText`).
     */
    ForestPasswordField:
      | "root"
      | "input"
      | "strength"
      | "segment"
      | "helperText";
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `PasswordField` component via
     * `theme.components.ForestPasswordField.defaultProps`.
     */
    ForestPasswordField: Partial<PasswordFieldProps>;
  }

  interface Components {
    ForestPasswordField?: {
      defaultProps?: ComponentsPropsList["ForestPasswordField"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestPasswordField"];
      variants?: ComponentsVariants["ForestPasswordField"];
    };
  }
}
