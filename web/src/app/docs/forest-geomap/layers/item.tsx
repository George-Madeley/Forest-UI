import LayersIcon from "@mui/icons-material/Layers";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LayersIllustration from "./illustration";

export const geoMapLayersNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-geomap/layers",
  title: "Layers",
  description:
    "Raster, vector, WMS, and WMTS map layers, with a layer switcher and loading indicator.",
  icon: <LayersIcon />,
  illustration: LayersIllustration,
};
