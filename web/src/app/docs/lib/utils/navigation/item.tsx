import ForkRightIcon from "@mui/icons-material/ForkRight";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const navigationNavItem: NavigationItemExt<Route> = {
  href: "/docs/lib/utils/navigation",
  title: "Navigation",
  description: "Navigation utility types and functions for the App Provider",
  icon: <ForkRightIcon />,
};
