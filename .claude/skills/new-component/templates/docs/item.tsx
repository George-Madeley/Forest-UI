import WidgetsIcon from "@mui/icons-material/Widgets";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const placeholderNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/Placeholder",
  title: "Placeholder",
  description: "__description__",
  icon: <WidgetsIcon />,
};
