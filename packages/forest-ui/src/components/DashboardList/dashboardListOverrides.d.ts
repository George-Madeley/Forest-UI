import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import type { DashboardListProps } from "./DashboardList";
import { DashboardListClassKey } from "./dashboardListClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestDashboardList: DashboardListClassKey;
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
