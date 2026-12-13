import NotificationsIcon from "@mui/icons-material/Notifications";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import NotiIllustration from "./illustration";

export const notiNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/modules/noti",
  title: "Noti",
  description: "Queued toast notifications, with a drawer of past ones.",
  icon: <NotificationsIcon />,
  illustration: NotiIllustration,
};
