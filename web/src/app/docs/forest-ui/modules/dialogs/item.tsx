import FeedbackIcon from "@mui/icons-material/Feedback";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import DialogsIllustration from "./illustration";

export const dialogsNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/modules/dialogs",
  title: "Dialogs",
  description: "An easy async dialog management system.",
  icon: <FeedbackIcon />,
  illustration: DialogsIllustration,
};
