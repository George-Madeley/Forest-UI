import DarkModeIcon from "@mui/icons-material/DarkMode";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ThemeIllustration from "./illustration";

export const themeNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/modules/theme",
  title: "Theme",
  description:
    "Theme provider, light and dark mode state, and a toggle to switch between them",
  icon: <DarkModeIcon />,
  illustration: ThemeIllustration,
};
