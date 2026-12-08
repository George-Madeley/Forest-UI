import LanIcon from "@mui/icons-material/Lan";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import NetworkIllustration from "./illustration";

export const networkNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/network",
  title: "Network",
  description: "Checks whether a host is this machine or on the local network.",
  icon: <LanIcon />,
  illustration: NetworkIllustration,
};
