import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseActivePageIllustration from "./illustration";

export const useActivePageNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useActivePage",
  title: "useActivePage",
  description: "A hook to get navigation information for the current page",
  icon: <PhishingIcon />,
  illustration: UseActivePageIllustration,
};
