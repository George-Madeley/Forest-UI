import InfoIcon from "@mui/icons-material/Info";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const infoButtonNavItem: NavigationItemExt<Route> = {
  href: "/docs/lib/components/InfoButton",
  title: "InfoButton",
  description:
    "InfoButton allows the user to quickly display an information button that, when clicked, will send off a notification (via the Noti system) with the given info message.",
  icon: <InfoIcon />,
};
