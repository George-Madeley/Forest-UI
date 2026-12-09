import MapIcon from "@mui/icons-material/Map";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import MapIllustration from "./illustration";

export const geoMapMapNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-geomap/map",
  title: "Map",
  description:
    "The GeoMap component, its props, and the state it shares through GeoMapProvider.",
  icon: <MapIcon />,
  illustration: MapIllustration,
};
