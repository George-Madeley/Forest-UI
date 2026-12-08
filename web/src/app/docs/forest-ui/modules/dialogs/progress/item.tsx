import HourglassBottomIcon from "@mui/icons-material/HourglassBottom";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ProgressDialogIllustration from "./illustration";

export const progressDialogNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/modules/dialogs/progress",
  title: "Progress Dialog",
  description:
    "Run a task in a dialog that shows its progress, with an optional Cancel.",
  icon: <HourglassBottomIcon />,
  illustration: ProgressDialogIllustration,
};
