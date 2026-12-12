import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import type { DashboardItemProps } from "./DashboardItem";
import { DashboardItemClassKey } from "./dashboardItemClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestDashboardItem: DashboardItemClassKey;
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
