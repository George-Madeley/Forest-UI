import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseStateWithHistoryIllustration from "./illustration";

export const useStateWithHistoryNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useStateWithHistory",
  title: "useStateWithHistory",
  description:
    "A hook that allows a component to keep track of a state's history.",
  icon: <PhishingIcon />,
  illustration: UseStateWithHistoryIllustration,
};
