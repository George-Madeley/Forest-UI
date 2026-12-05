import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseDebounceIllustration from "./illustration";

export const useDebounceNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useDebounce",
  title: "useDebounce",
  description:
    "A hook that allows a component to delay the execution of a callback function for a specified amount of time.",
  icon: <PhishingIcon />,
  illustration: UseDebounceIllustration,
};
