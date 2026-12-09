import OfflinePinIcon from "@mui/icons-material/OfflinePin";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import OfflineIllustration from "./illustration";

export const geoMapOfflineNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-geomap/offline",
  title: "Offline Maps",
  description:
    "Save map tiles in the browser so maps can be viewed without a network connection.",
  icon: <OfflinePinIcon />,
  illustration: OfflineIllustration,
};
