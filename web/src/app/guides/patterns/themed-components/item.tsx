import PaletteIcon from "@mui/icons-material/Palette";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ThemedComponentsIllustration from "./illustration";

export const patternsThemedComponentsNavItem: NavigationItemExt<Route> = {
  href: "/guides/patterns/themed-components",
  title: "Themed components",
  description:
    "Build components the theme can restyle and set defaults for, the way MUI and Forest UI do.",
  icon: <PaletteIcon />,
  illustration: ThemedComponentsIllustration,
};
