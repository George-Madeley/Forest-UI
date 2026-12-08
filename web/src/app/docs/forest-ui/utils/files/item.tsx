import FileOpenIcon from "@mui/icons-material/FileOpen";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FilesIllustration from "./illustration";

export const filesNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/files",
  title: "Files",
  description:
    "Reads a file from an input or a drop as text, bytes or a data URL.",
  icon: <FileOpenIcon />,
  illustration: FilesIllustration,
};
