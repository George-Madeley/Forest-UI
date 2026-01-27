import { NavigationItemExt } from "~/types/global";
import LocationOnIcon from "@mui/icons-material/LocationOn";

export const coordinateFieldNavItem: NavigationItemExt = {
  segment: "CoordinateField",
  title: "CoordinateField",
  description:
    "CoordinateField allows you to enter a latitude/longitude coordinate in multiple different formats.",
  icon: <LocationOnIcon />,
};
