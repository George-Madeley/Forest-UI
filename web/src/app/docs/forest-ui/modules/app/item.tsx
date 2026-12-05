import AppsIcon from "@mui/icons-material/Apps";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import AppIllustration from "./illustration";

export const appNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/modules/app",
  title: "App",
  description:
    "App provider to components and hooks requiring app-level information",
  icon: <AppsIcon />,
  illustration: AppIllustration,
};
