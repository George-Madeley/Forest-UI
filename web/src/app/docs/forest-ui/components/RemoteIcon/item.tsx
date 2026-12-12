import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import RemoteIconIllustration from "./illustration";

export const remoteIconNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/RemoteIcon",
  title: "Remote Icon",
  description:
    "RemoteIcon fetches an SVG from a URL and renders its paths as a Material UI icon.",
  icon: <CloudDownloadIcon />,
  illustration: RemoteIconIllustration,
};
