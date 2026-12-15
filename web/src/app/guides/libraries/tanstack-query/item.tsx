import SyncIcon from "@mui/icons-material/Sync";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LibrariesTanstackQueryIllustration from "./illustration";

export const librariesTanstackQueryNavItem: NavigationItemExt<Route> = {
  href: "/guides/libraries/tanstack-query",
  title: "TanStack Query",
  description:
    "Fetching, caching and polling server data, with control over every request.",
  icon: <SyncIcon />,
  illustration: LibrariesTanstackQueryIllustration,
};
