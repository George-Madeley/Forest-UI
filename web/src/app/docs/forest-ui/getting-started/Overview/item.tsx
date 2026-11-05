import DrawIcon from "@mui/icons-material/Draw";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const overviewNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/getting-started/Overview",
  title: "Overview",
  description: "Overview of the Forest-UI library",
  icon: <DrawIcon />,
};
