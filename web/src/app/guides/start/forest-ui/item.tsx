import WidgetsIcon from "@mui/icons-material/Widgets";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ForestUiIllustration from "./illustration";

export const startForestUiNavItem: NavigationItemExt<Route> = {
  href: "/guides/start/forest-ui",
  title: "Add Forest UI",
  description:
    "Install @forest/ui, wrap the app in its AppProvider, and add the other libraries you need.",
  icon: <WidgetsIcon />,
  illustration: ForestUiIllustration,
};
