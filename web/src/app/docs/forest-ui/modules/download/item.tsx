import DownloadIcon from "@mui/icons-material/Download";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const downloadNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/modules/download",
  title: "Download",
  description: "A file download handler for React Router Framework apps",
  icon: <DownloadIcon />,
};
