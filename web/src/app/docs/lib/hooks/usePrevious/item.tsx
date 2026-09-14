import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const usePreviousNavItem: NavigationItemExt<Route> = {
  href: "/docs/lib/hooks/usePrevious",
  title: "usePrevious",
  description:
    "A hook that allows a component to keep track of the previous value of a variable.",
  icon: <PhishingIcon />,
};
