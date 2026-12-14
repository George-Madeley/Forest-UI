import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import type { DashboardLayoutProps } from "./DashboardLayout";
import { DashboardLayoutClassKey } from "./dashboardLayoutClasses";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestDashboardLayout: DashboardLayoutClassKey;
  }

  interface ComponentsPropsList {
    ForestDashboardLayout: Partial<DashboardLayoutProps>;
  }

  interface Components {
    ForestDashboardLayout?: {
      defaultProps?: ComponentsPropsList["ForestDashboardLayout"];
      styleOverrides?: ComponentsOverrides<Theme>["ForestDashboardLayout"];
      variants?: ComponentsVariants["ForestDashboardLayout"];
    };
  }
}
