import AltRouteIcon from "@mui/icons-material/AltRoute";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LibrariesNextjsVsReactRouterIllustration from "./illustration";

export const librariesNextjsVsReactRouterNavItem: NavigationItemExt<Route> = {
  href: "/guides/libraries/nextjs-vs-react-router",
  title: "Next.js vs React Router",
  description: "Why Forest UI apps use React Router rather than Next.js.",
  icon: <AltRouteIcon />,
  illustration: LibrariesNextjsVsReactRouterIllustration,
};
