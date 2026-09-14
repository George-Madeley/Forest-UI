import DrawIcon from "@mui/icons-material/Draw";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const overviewNavItem: NavigationItemExt<Route> = {
  href: "/learn/getting-started/overview",
  title: "Overview",
  description: "Overview of the web development education learning materials",
  icon: <DrawIcon />,
};
