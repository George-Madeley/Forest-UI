import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { ResponsiveButtonProps } from "./ResponsiveButton";
import { ResponsiveButtonClassKey } from "./responsiveButtonClasses";

/**
 * Internal theme type with the MUI component map removed, used to type
 * `styleOverrides` for the themed `ResponsiveButton` component.
 */
type Theme = Omit<MuiTheme, "components">;

/**
 * Theme augmentation for the `ResponsiveButton` component.
 */
declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestResponsiveButton: ResponsiveButtonClassKey;
  }

  interface ComponentsPropsList {
    ForestResponsiveButton: Partial<ResponsiveButtonProps>;
  }

  interface Components {
    ForestResponsiveButton?: {
      defaultProps?: ComponentsPropsList["ForestResponsiveButton"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestResponsiveButton"];
      variants?: ComponentsVariants["ForestResponsiveButton"];
    };
  }
}
