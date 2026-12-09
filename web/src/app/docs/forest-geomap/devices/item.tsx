import MyLocationIcon from "@mui/icons-material/MyLocation";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import DevicesIllustration from "./illustration";

export const geoMapDevicesNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-geomap/devices",
  title: "Devices",
  description:
    "Device markers with custom icons, popups, accuracy circles, trails, and follow mode.",
  icon: <MyLocationIcon />,
  illustration: DevicesIllustration,
};
