import PaletteIcon from "@mui/icons-material/Palette";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const themingNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/getting-started/Theming",
  title: "Theming",
  description:
    "Customise Forest-UI components through the MUI theme: default props, style overrides, classes and colour schemes",
  icon: <PaletteIcon />,
};
