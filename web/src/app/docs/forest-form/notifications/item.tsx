import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import NotificationsIllustration from "./illustration";

export const formNotificationsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/notifications",
  title: "Notifications",
  description:
    "Lists a form's errors and warnings in notifications when a submit fails; clicking one goes to the field.",
  icon: <NotificationsActiveIcon />,
  illustration: NotificationsIllustration,
};
