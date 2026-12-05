import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseTimeoutIllustration from "./illustration";

export const useTimeoutNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useTimeout",
  title: "useTimeout",
  description: "A hook that allows a component to set and clear a timeout.",
  icon: <PhishingIcon />,
  illustration: UseTimeoutIllustration,
};
