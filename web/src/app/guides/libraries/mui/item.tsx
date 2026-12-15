import PaletteIcon from "@mui/icons-material/Palette";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LibrariesMuiIllustration from "./illustration";

export const librariesMuiNavItem: NavigationItemExt<Route> = {
  href: "/guides/libraries/mui",
  title: "MUI",
  description: "Why Forest UI apps use Material UI for components and styling.",
  icon: <PaletteIcon />,
  illustration: LibrariesMuiIllustration,
};
