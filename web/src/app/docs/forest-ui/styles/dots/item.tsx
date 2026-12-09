import GridOnIcon from "@mui/icons-material/GridOn";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import DotsIllustration from "./illustration";

export const dotsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/styles/dots",
  title: "Dots",
  description: "A repeating grid of dots for subtle backgrounds",
  icon: <GridOnIcon />,
  illustration: DotsIllustration,
};
