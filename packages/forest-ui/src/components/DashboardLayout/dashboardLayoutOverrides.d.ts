import {
  ComponentsOverrides,
  ComponentsVariants,
  Theme as MuiTheme,
} from "@mui/material/styles";

import type { DashboardLayoutProps } from "./DashboardLayout";

type Theme = Omit<MuiTheme, "components">;

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey {
    ForestDashboardLayout:
      | "root"
      | "appBar"
      | "toolbar"
      | "titleArea"
      | "titleLink"
      | "titleLogo"
      | "titleText"
      | "actions"
      | "navigationDrawer"
      | "navigationNav"
      | "skipLink"
      | "main"
      | "content"
      | "footer"
      | "menuButton"
      | "drawerOpen"
      | "drawerClosed"
      | "viewportDesktop"
      | "viewportTablet"
      | "viewportMobile";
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
