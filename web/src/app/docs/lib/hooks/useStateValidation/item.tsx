import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const useStateValidationNavItem: NavigationItemExt<Route> = {
  href: "/docs/lib/hooks/useStateValidation",
  title: "useStateValidation",
  description:
    "A hook tht allows a component to keep track of a state value and validate the state value on each change.",
  icon: <PhishingIcon />,
};
