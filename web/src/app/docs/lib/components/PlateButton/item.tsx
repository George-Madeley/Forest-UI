import GamepadIcon from "@mui/icons-material/Gamepad";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const plateButtonNavItem: NavigationItemExt<Route> = {
  href: "/docs/lib/components/PlateButton",
  title: "PlateButton",
  description: "An enlarged button with a mesh background and icon",
  icon: <GamepadIcon />,
};
