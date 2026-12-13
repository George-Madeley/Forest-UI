import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const formOverviewNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/getting-started/Overview",
  title: "Overview",
  description: "What Forest Form is and what it can do.",
  icon: <InfoOutlinedIcon />,
};
