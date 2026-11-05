import InstallDesktopIcon from "@mui/icons-material/InstallDesktop";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const geoMapInstallationNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-geomap/getting-started/Installation",
  title: "Installation",
  description: "Add Forest GeoMap and Leaflet to your project.",
  icon: <InstallDesktopIcon />,
};
