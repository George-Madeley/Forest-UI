import GamepadIcon from "@mui/icons-material/Gamepad";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const responsiveButtonNavItem: NavigationItemExt<Route> = {
  href: "/docs/lib/components/ResponsiveButton",
  title: "ResponsiveButton",
  description:
    "A button that changes between a MUI Button and Icon Button depending on the viewport size",
  icon: <GamepadIcon />,
};
