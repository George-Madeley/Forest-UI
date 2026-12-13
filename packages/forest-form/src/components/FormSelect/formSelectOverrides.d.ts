import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormSelectProps } from "./FormSelect";
import { FormSelectClassKey } from "./formSelectClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormSelect: FormSelectClassKey;
  }

  interface ComponentsPropsList {
    ForestFormSelect: Partial<FormSelectProps>;
  }

  interface Components {
    ForestFormSelect?: {
      defaultProps?: ComponentsPropsList["ForestFormSelect"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormSelect"];
      variants?: ComponentsVariants["ForestFormSelect"];
    };
  }
}
