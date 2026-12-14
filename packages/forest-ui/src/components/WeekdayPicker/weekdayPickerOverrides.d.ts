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
    /**
     * Registers `ForestWeekdayPicker` slots for `theme.components` styling.
     */
    ForestWeekdayPicker: WeekdayPickerClassKey;
  }

  interface ComponentsPropsList {
    /**
     * Default props applicable to the `WeekdayPicker` component via
     * `theme.components.ForestWeekdayPicker.defaultProps`.
     */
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
