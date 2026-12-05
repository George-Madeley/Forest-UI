import NotificationsIcon from "@mui/icons-material/Notifications";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import NotiIllustration from "./illustration";

export const notiNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/modules/noti",
  title: "Noti",
  description: "A modern system extending the notistack toast package.",
  icon: <NotificationsIcon />,
  illustration: NotiIllustration,
};
