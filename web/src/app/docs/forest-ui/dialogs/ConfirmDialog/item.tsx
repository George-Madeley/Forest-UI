import ThumbsUpDownIcon from "@mui/icons-material/ThumbsUpDown";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ConfirmDialogIllustration from "./illustration";

export const confirmDialogNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/dialogs/ConfirmDialog",
  title: "Confirm Dialog",
  description: "Ask the user to confirm or cancel an action.",
  icon: <ThumbsUpDownIcon />,
  illustration: ConfirmDialogIllustration,
};
