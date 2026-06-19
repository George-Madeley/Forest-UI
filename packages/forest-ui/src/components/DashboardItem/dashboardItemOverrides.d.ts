import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import type { DashboardItemProps } from "./DashboardItem";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestDashboardItem:
      | "root"
      | "button"
      | "iconContainer"
      | "icon"
      | "avatar"
      | "title"
      | "chevron"
      | "nestedPopover"
      | "selected"
      | "disabled"
      | "popover"
      | "hideIcons"
      | "sizeSmall"
      | "sizeMedium";
  }

  interface ComponentsPropsList {
    ForestDashboardItem: Partial<DashboardItemProps>;
  }

  interface Components {
    ForestDashboardItem?: {
      defaultProps?: ComponentsPropsList["ForestDashboardItem"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestDashboardItem"];
      variants?: ComponentsVariants["ForestDashboardItem"];
    };
  }
}
