import DrawIcon from "@mui/icons-material/Draw";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const usageNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/getting-started/Usage",
  title: "Usage",
  description: "How to use and optimize the Forest-UI package",
  icon: <DrawIcon />,
};
