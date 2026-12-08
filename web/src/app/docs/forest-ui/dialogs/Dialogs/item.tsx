import FeedbackIcon from "@mui/icons-material/Feedback";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import DialogsGuideIllustration from "./illustration";

export const dialogsGuideNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/dialogs/Dialogs",
  title: "Dialogs",
  description:
    "Set up the dialog system, open and close dialogs with useDialogs, build your own, and find the premade ones.",
  icon: <FeedbackIcon />,
  illustration: DialogsGuideIllustration,
};
