import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const useOnMountNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useOnMount",
  title: "useOnMount",
  description:
    "A hook that allows a component to run a callback function only on mount.",
  icon: <PhishingIcon />,
};
