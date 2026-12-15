import WidgetsIcon from "@mui/icons-material/Widgets";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ComponentsIllustration from "./illustration";

export const patternsComponentsNavItem: NavigationItemExt<Route> = {
  href: "/guides/patterns/components",
  title: "Components and elements",
  description:
    "One component per file, what a component is compared with an element, and how to name and export them.",
  icon: <WidgetsIcon />,
  illustration: ComponentsIllustration,
};
