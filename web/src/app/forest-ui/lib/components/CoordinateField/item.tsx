import LocationOnIcon from "@mui/icons-material/LocationOn";

import { NavigationItemExt } from "~/types/global";

export const coordinateFieldNavItem: NavigationItemExt = {
  segment: "CoordinateField",
  title: "CoordinateField",
  description:
    "CoordinateField allows you to enter a latitude/longitude coordinate in multiple different formats.",
  icon: <LocationOnIcon />,
};
