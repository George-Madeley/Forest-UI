import GamepadIcon from "@mui/icons-material/Gamepad";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ResponsiveButtonIllustration from "./illustration";

export const responsiveButtonNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/ResponsiveButton",
  title: "Responsive Button",
  description:
    "A button that changes between a MUI Button and Icon Button depending on the viewport size",
  icon: <GamepadIcon />,
  illustration: ResponsiveButtonIllustration,
};
