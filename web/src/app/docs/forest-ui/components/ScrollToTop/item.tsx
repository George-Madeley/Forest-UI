import VerticalAlignTopIcon from "@mui/icons-material/VerticalAlignTop";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ScrollToTopIllustration from "./illustration";

export const scrollToTopNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/ScrollToTop",
  title: "Scroll To Top",
  description:
    "A floating button that appears once the page is scrolled down, and scrolls it back to the top.",
  icon: <VerticalAlignTopIcon />,
  illustration: ScrollToTopIllustration,
};
