import UploadIcon from "@mui/icons-material/Upload";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FileButtonIllustration from "./illustration";

export const fileButtonNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/FileButton",
  title: "File Button",
  description: "Makes any button open the file picker and hands you the files.",
  icon: <UploadIcon />,
  illustration: FileButtonIllustration,
};
