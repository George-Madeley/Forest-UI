import UploadFileIcon from "@mui/icons-material/UploadFile";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FileDropZoneIllustration from "./illustration";

export const fileDropZoneNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/FileDropZone",
  title: "File Drop Zone",
  description:
    "Drop files onto a tile or any element, checked against accept and optionally read.",
  icon: <UploadFileIcon />,
  illustration: FileDropZoneIllustration,
};
