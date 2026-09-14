import DrawIcon from "@mui/icons-material/Draw";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const licensesNavItem: NavigationItemExt<Route> = {
  href: "/learn/getting-started/licenses",
  title: "Licenses",
  description: "Licenses related to the use of these educational materials",
  icon: <DrawIcon />,
};
