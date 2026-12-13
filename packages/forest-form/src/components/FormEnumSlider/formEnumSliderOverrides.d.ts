import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormEnumSliderProps } from "./FormEnumSlider";
import { FormEnumSliderClassKey } from "./formEnumSliderClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormEnumSlider: FormEnumSliderClassKey;
  }

  interface ComponentsPropsList {
    ForestFormEnumSlider: Partial<FormEnumSliderProps>;
  }

  interface Components {
    ForestFormEnumSlider?: {
      defaultProps?: ComponentsPropsList["ForestFormEnumSlider"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormEnumSlider"];
      variants?: ComponentsVariants["ForestFormEnumSlider"];
    };
  }
}
