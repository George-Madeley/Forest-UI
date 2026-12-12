import DashboardIcon from "@mui/icons-material/Dashboard";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import DashboardLayoutIllustration from "./illustration";

export const dashboardLayoutNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/DashboardLayout",
  title: "Dashboard Layout",
  description:
    "A dashboard layout with navigational sidebars for your application",
  icon: <DashboardIcon />,
  illustration: DashboardLayoutIllustration,
};
