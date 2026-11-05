import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const useSessionStorageNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useSessionStorage",
  title: "useSessionStorage",
  description:
    "A hook that keeps a serializable state value in sync with session storage.",
  icon: <PhishingIcon />,
};
