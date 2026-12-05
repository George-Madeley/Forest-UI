import PaletteIcon from "@mui/icons-material/Palette";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import MeshIllustration from "./illustration";

export const meshNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/styles/mesh",
  title: "Mesh",
  description: "An easy solution to creating mesh backgrounds",
  icon: <PaletteIcon />,
  illustration: MeshIllustration,
};
