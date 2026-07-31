import DownloadIcon from "@mui/icons-material/Download";

import { NavigationItemExt } from "~/types/global";

export const downloadNavItem: NavigationItemExt = {
  segment: "download",
  title: "Download",
  description: "A file download handler for React Router Framework apps",
  icon: <DownloadIcon />,
};
