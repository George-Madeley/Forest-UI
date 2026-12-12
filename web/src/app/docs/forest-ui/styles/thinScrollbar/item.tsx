import SwapVertIcon from "@mui/icons-material/SwapVert";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ThinScrollbarIllustration from "./illustration";

export const thinScrollbarNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/styles/thinScrollbar",
  title: "Thin Scrollbar",
  description: "Thin scrollbars in the theme's colours",
  icon: <SwapVertIcon />,
  illustration: ThinScrollbarIllustration,
};
