import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { ScrollToTopProps } from "./ScrollToTop";
import { ScrollToTopClassKey } from "./scrollToTopClasses";

/**
 * Internal theme type with the MUI component map removed, used to type
 * `styleOverrides` for the themed `ScrollToTop` component.
 */
type Theme = Omit<MuiTheme, "components">;

/**
 * Theme augmentation for the `ScrollToTop` component.
 */
declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestScrollToTop: ScrollToTopClassKey;
  }

  interface ComponentsPropsList {
    ForestScrollToTop: Partial<ScrollToTopProps>;
  }

  interface Components {
    ForestScrollToTop?: {
      defaultProps?: ComponentsPropsList["ForestScrollToTop"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestScrollToTop"];
      variants?: ComponentsVariants["ForestScrollToTop"];
    };
  }
}
