import DescriptionIcon from "@mui/icons-material/Description";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const pageContainerNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/PageContainer",
  title: "PageContainer",
  description:
    "A container with the title and breadcrumbs of the current page.",
  icon: <DescriptionIcon />,
};
