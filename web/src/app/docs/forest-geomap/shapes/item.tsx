import PentagonIcon from "@mui/icons-material/Pentagon";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ShapesIllustration from "./illustration";

export const geoMapShapesNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-geomap/shapes",
  title: "Shapes & Drawing",
  description:
    "Circles, polygons, lines, and rectangles that can be edited, drawn, and fitted into view.",
  icon: <PentagonIcon />,
  illustration: ShapesIllustration,
};
