import DrawIcon from "@mui/icons-material/Draw";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const installationNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/getting-started/Installation",
  title: "Installation",
  description: "Installation instruction for Forest-UI",
  icon: <DrawIcon />,
};
