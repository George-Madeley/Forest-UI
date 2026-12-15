import MenuBookIcon from "@mui/icons-material/MenuBook";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LearnResourcesIllustration from "./illustration";

export const learnResourcesNavItem: NavigationItemExt<Route> = {
  href: "/guides/learn/resources",
  title: "Learning resources",
  description:
    "Docs sites, courses and references for HTML, CSS, JavaScript, TypeScript and React.",
  icon: <MenuBookIcon />,
  illustration: LearnResourcesIllustration,
};
