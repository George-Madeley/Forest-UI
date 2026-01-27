import { NavigationItemExt } from "~/types/global";
import DownloadIcon from "@mui/icons-material/Download";

export const downloadNavItem: NavigationItemExt = {
  segment: "download",
  title: "Download",
  description: "A file download handler for React Router Framework apps",
  icon: <DownloadIcon />,
};
