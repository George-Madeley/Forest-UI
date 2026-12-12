import InstallDesktopIcon from "@mui/icons-material/InstallDesktop";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import InstallationIllustration from "./illustration";

export const configInstallationNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-config/installation",
  title: "Installation",
  description:
    "Add @forest/config from npm or use it from an forest-ui submodule.",
  icon: <InstallDesktopIcon />,
  illustration: InstallationIllustration,
};
