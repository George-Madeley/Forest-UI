import BoltIcon from "@mui/icons-material/Bolt";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ViteReactRouterIllustration from "./illustration";

export const startViteReactRouterNavItem: NavigationItemExt<Route> = {
  href: "/guides/start/vite-react-router",
  title: "Create the app",
  description:
    "Create a Vite app in React Router framework mode, built as a single-page app.",
  icon: <BoltIcon />,
  illustration: ViteReactRouterIllustration,
};
