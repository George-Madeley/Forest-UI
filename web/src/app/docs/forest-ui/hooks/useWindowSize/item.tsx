import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseWindowSizeIllustration from "./illustration";

export const useWindowSizeNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useWindowSize",
  title: "useWindowSize",
  description:
    "a hook that allows a component to keep track of the current size of the browser window.",
  icon: <PhishingIcon />,
  illustration: UseWindowSizeIllustration,
};
