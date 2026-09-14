import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const usePreDebounceNavItem: NavigationItemExt<Route> = {
  href: "/docs/lib/hooks/usePreDebounce",
  title: "usePreDebounce",
  description:
    "A hook that allows a component to call a function and prevent any additional calls for a given amount of time.",
  icon: <PhishingIcon />,
};
