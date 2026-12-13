import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormEnumRadioGroupProps } from "./FormEnumRadioGroup";
import { FormEnumRadioGroupClassKey } from "./formEnumRadioGroupClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormEnumRadioGroup: FormEnumRadioGroupClassKey;
  }

  interface ComponentsPropsList {
    ForestFormEnumRadioGroup: Partial<FormEnumRadioGroupProps>;
  }

  interface Components {
    ForestFormEnumRadioGroup?: {
      defaultProps?: ComponentsPropsList["ForestFormEnumRadioGroup"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormEnumRadioGroup"];
      variants?: ComponentsVariants["ForestFormEnumRadioGroup"];
    };
  }
}
