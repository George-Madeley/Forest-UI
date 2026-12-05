import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseLocalStorageIllustration from "./illustration";

export const useLocalStorageNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useLocalStorage",
  title: "useLocalStorage",
  description:
    "A hook that keeps a serializable state value in sync with local storage.",
  icon: <PhishingIcon />,
  illustration: UseLocalStorageIllustration,
};
