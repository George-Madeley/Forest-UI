import ForkRightIcon from "@mui/icons-material/ForkRight";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import NavigationIllustration from "./illustration";

export const navigationNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/navigation",
  title: "Navigation",
  description: "Navigation utility types and functions for the App Provider",
  icon: <ForkRightIcon />,
  illustration: NavigationIllustration,
};
