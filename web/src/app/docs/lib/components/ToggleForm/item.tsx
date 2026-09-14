import ToggleOnIcon from "@mui/icons-material/ToggleOn";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const toggleFormNavItem: NavigationItemExt<Route> = {
  href: "/docs/lib/components/ToggleForm",
  title: "ToggleForm",
  description: "A collapsible stack of components that can be controlled",
  icon: <ToggleOnIcon />,
};
