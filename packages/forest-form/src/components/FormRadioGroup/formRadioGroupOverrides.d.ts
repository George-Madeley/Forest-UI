import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormRadioGroupProps } from "./FormRadioGroup";
import { FormRadioGroupClassKey } from "./formRadioGroupClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormRadioGroup: FormRadioGroupClassKey;
  }

  interface ComponentsPropsList {
    ForestFormRadioGroup: Partial<FormRadioGroupProps>;
  }

  interface Components {
    ForestFormRadioGroup?: {
      defaultProps?: ComponentsPropsList["ForestFormRadioGroup"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormRadioGroup"];
      variants?: ComponentsVariants["ForestFormRadioGroup"];
    };
  }
}
