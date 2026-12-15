import RouteIcon from "@mui/icons-material/Route";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LibrariesReactRouterModesIllustration from "./illustration";

export const librariesReactRouterModesNavItem: NavigationItemExt<Route> = {
  href: "/guides/libraries/react-router-modes",
  title: "React Router modes",
  description:
    "Declarative, data and framework mode, and why Forest UI apps use framework mode.",
  icon: <RouteIcon />,
  illustration: LibrariesReactRouterModesIllustration,
};
