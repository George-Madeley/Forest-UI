import { NavigationItemExt } from "~/types/global";
import GamepadIcon from "@mui/icons-material/Gamepad";

export const responsiveButtonNavItem: NavigationItemExt = {
  segment: "ResponsiveButton",
  title: "ResponsiveButton",
  description:
    "A button that changes between a MUI Button and Icon Button depending on the viewport size",
  icon: <GamepadIcon />,
};
