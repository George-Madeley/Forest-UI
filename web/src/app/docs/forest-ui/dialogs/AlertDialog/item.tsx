import AnnouncementIcon from "@mui/icons-material/Announcement";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import AlertDialogIllustration from "./illustration";

export const alertDialogNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/dialogs/AlertDialog",
  title: "AlertDialog",
  description: "Show a message the user acknowledges with OK.",
  icon: <AnnouncementIcon />,
  illustration: AlertDialogIllustration,
};
