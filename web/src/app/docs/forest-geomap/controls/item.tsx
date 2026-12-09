import TuneIcon from "@mui/icons-material/Tune";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ControlsIllustration from "./illustration";

export const geoMapControlsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-geomap/controls",
  title: "Controls",
  description:
    "Zoom, scale, and coordinate controls, control positions, and custom controls.",
  icon: <TuneIcon />,
  illustration: ControlsIllustration,
};
