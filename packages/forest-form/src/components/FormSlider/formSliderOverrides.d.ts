import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormSliderProps } from "./FormSlider";
import { FormSliderClassKey } from "./formSliderClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormSlider: FormSliderClassKey;
  }

  interface ComponentsPropsList {
    ForestFormSlider: Partial<FormSliderProps>;
  }

  interface Components {
    ForestFormSlider?: {
      defaultProps?: ComponentsPropsList["ForestFormSlider"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormSlider"];
      variants?: ComponentsVariants["ForestFormSlider"];
    };
  }
}
