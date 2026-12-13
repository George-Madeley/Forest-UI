import InstallDesktopIcon from "@mui/icons-material/InstallDesktop";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const formInstallationNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/getting-started/Installation",
  title: "Installation",
  description: "Add Forest Form and react-hook-form to your project.",
  icon: <InstallDesktopIcon />,
};
