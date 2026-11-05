import MoreIcon from "@mui/icons-material/More";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const labelsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/modules/labels",
  title: "Labels",
  description:
    "A utility function designed to create and format labels for given TypeScript objects",
  icon: <MoreIcon />,
};
