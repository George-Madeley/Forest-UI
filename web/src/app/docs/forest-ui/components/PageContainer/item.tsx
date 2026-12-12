import DescriptionIcon from "@mui/icons-material/Description";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import PageContainerIllustration from "./illustration";

export const pageContainerNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/PageContainer",
  title: "Page Container",
  description:
    "A container with the title and breadcrumbs of the current page.",
  icon: <DescriptionIcon />,
  illustration: PageContainerIllustration,
};
