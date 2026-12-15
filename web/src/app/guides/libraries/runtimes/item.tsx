import MemoryIcon from "@mui/icons-material/Memory";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LibrariesRuntimesIllustration from "./illustration";

export const librariesRuntimesNavItem: NavigationItemExt<Route> = {
  href: "/guides/libraries/runtimes",
  title: "Node, Bun and Deno",
  description:
    "Which JavaScript runtime to use, and what switching from Node involves.",
  icon: <MemoryIcon />,
  illustration: LibrariesRuntimesIllustration,
};
