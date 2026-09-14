import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const usePostDebounceNavItem: NavigationItemExt<Route> = {
  href: "/docs/lib/hooks/usePostDebounce",
  title: "usePostDebounce",
  description:
    "A hook that allows a component to delay the execution of a callback function for a specified amount of time.",
  icon: <PhishingIcon />,
};
