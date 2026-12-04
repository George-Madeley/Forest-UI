import SmartToyIcon from "@mui/icons-material/SmartToy";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const claudePluginNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/getting-started/ClaudePlugin",
  title: "Claude Plugin",
  description:
    "The forest-ui Claude Code plugin: docs of your version, setup, upgrades and hooks",
  icon: <SmartToyIcon />,
};
