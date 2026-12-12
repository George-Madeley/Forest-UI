import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import { WeekdayPickerProps } from "./WeekdayPicker";
import { WeekdayPickerClassKey } from "./weekdayPickerClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestWeekdayPicker: WeekdayPickerClassKey;
  }

  interface ComponentsPropsList {
    ForestWeekdayPicker: Partial<WeekdayPickerProps>;
  }

  interface Components {
    ForestWeekdayPicker?: {
      defaultProps?: ComponentsPropsList["ForestWeekdayPicker"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestWeekdayPicker"];
      variants?: ComponentsVariants["ForestWeekdayPicker"];
    };
  }
}
