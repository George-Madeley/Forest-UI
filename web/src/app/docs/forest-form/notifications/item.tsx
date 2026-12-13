import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import NotificationsIllustration from "./illustration";

export const formNotificationsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/notifications",
  title: "Notifications",
  description:
    "Shows a notification for each field with an error or warning when a submit fails; pressing one goes to the field.",
  icon: <NotificationsActiveIcon />,
  illustration: NotificationsIllustration,
};
