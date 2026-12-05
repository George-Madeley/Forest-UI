import GamepadIcon from "@mui/icons-material/Gamepad";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import PlateButtonIllustration from "./illustration";

export const plateButtonNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/PlateButton",
  title: "PlateButton",
  description: "An enlarged button with a mesh background and icon",
  icon: <GamepadIcon />,
  illustration: PlateButtonIllustration,
};
