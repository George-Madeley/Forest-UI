import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FolderStructureIllustration from "./illustration";

export const startFolderStructureNavItem: NavigationItemExt<Route> = {
  href: "/guides/start/folder-structure",
  title: "Lay out the folders",
  description:
    "Where each kind of file goes, from public/ to the folders inside src/.",
  icon: <FolderOpenIcon />,
  illustration: FolderStructureIllustration,
};
