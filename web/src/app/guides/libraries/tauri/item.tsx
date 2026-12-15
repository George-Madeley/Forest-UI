import DesktopWindowsIcon from "@mui/icons-material/DesktopWindows";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LibrariesTauriIllustration from "./illustration";

export const librariesTauriNavItem: NavigationItemExt<Route> = {
  href: "/guides/libraries/tauri",
  title: "Tauri",
  description:
    "Why Forest UI builds desktop and mobile apps with Tauri rather than Electron or Capacitor.",
  icon: <DesktopWindowsIcon />,
  illustration: LibrariesTauriIllustration,
};
