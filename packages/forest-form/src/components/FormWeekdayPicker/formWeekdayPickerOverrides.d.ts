import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { FormWeekdayPickerProps } from "./FormWeekdayPicker";
import { FormWeekdayPickerClassKey } from "./formWeekdayPickerClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestFormWeekdayPicker: FormWeekdayPickerClassKey;
  }

  interface ComponentsPropsList {
    ForestFormWeekdayPicker: Partial<FormWeekdayPickerProps>;
  }

  interface Components {
    ForestFormWeekdayPicker?: {
      defaultProps?: ComponentsPropsList["ForestFormWeekdayPicker"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestFormWeekdayPicker"];
      variants?: ComponentsVariants["ForestFormWeekdayPicker"];
    };
  }
}
