import BoltIcon from "@mui/icons-material/Bolt";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ViteIllustration from "./illustration";

export const configViteNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-config/vite",
  title: "Vite",
  description:
    "A Vite plugin for submodule sources, env checks, proxies, the app version and gzip.",
  icon: <BoltIcon />,
  illustration: ViteIllustration,
};
