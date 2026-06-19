import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import type { DashboardListProps } from "./DashboardList";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestDashboardList:
      | "root"
      | "list"
      | "header"
      | "divider"
      | "pageItem"
      | "popover"
      | "depth0"
      | "depth1"
      | "depth2"
      | "depth3"
      | "hiddenIcons"
      | "sizeSmall"
      | "sizeMedium";
  }

  interface ComponentsPropsList {
    ForestDashboardList: Partial<DashboardListProps>;
  }

  interface Components {
    ForestDashboardList?: {
      defaultProps?: ComponentsPropsList["ForestDashboardList"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestDashboardList"];
      variants?: ComponentsVariants["ForestDashboardList"];
    };
  }
}
