import FeedbackIcon from "@mui/icons-material/Feedback";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import DialogsProviderIllustration from "./illustration";

export const dialogsProviderNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/dialogs/DialogsProvider",
  title: "DialogsProvider",
  description:
    "Set up the dialog system, open dialogs with useDialogs, and build your own.",
  icon: <FeedbackIcon />,
  illustration: DialogsProviderIllustration,
};
