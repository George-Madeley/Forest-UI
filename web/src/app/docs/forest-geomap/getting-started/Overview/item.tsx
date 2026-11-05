import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const geoMapOverviewNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-geomap/getting-started/Overview",
  title: "Overview",
  description: "What Forest GeoMap is and what it can do.",
  icon: <InfoOutlinedIcon />,
};
