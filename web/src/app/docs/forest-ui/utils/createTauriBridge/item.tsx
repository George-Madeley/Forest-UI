import DesktopWindowsIcon from "@mui/icons-material/DesktopWindows";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import CreateTauriBridgeIllustration from "./illustration";

export const createTauriBridgeNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/createTauriBridge",
  title: "Tauri Bridge",
  description:
    "Calls a Tauri backend's commands with typed arguments and results, and falls back to a value per command outside Tauri.",
  icon: <DesktopWindowsIcon />,
  illustration: CreateTauriBridgeIllustration,
};
