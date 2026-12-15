import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import IndexFilesIllustration from "./illustration";

export const patternsIndexFilesNavItem: NavigationItemExt<Route> = {
  href: "/guides/patterns/index-files",
  title: "Index files",
  description:
    "What index.ts files do, when a folder needs one, and what barrel files cost.",
  icon: <FolderOpenIcon />,
  illustration: IndexFilesIllustration,
};
