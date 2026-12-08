import PaletteIcon from "@mui/icons-material/Palette";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ColorsIllustration from "./illustration";

export const colorsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/colors",
  title: "Colors",
  description:
    "Helpers for giving things distinct, stable colours and for mixing colours.",
  icon: <PaletteIcon />,
  illustration: ColorsIllustration,
};
