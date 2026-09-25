import FeedbackIcon from "@mui/icons-material/Feedback";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const dialogsNavItem: NavigationItemExt<Route> = {
  href: "/docs/lib/modules/dialogs",
  title: "Dialogs",
  description: "An easy async dialog management system.",
  icon: <FeedbackIcon />,
};
