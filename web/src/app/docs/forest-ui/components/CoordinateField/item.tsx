import LocationOnIcon from "@mui/icons-material/LocationOn";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import CoordinateFieldIllustration from "./illustration";

export const coordinateFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/CoordinateField",
  title: "CoordinateField",
  description:
    "CoordinateField allows you to enter a latitude/longitude coordinate in multiple different formats.",
  icon: <LocationOnIcon />,
  illustration: CoordinateFieldIllustration,
};
