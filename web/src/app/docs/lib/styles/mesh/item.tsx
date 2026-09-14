import PaletteIcon from "@mui/icons-material/Palette";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const meshNavItem: NavigationItemExt<Route> = {
  href: "/docs/lib/styles/mesh",
  title: "Mesh",
  description: "An easy solution to creating mesh backgrounds",
  icon: <PaletteIcon />,
};
