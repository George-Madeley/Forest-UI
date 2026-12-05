import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseSizeIllustration from "./illustration";

export const useSizeNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useSize",
  title: "useSize",
  description:
    "A hook that allows a component to track the size of an element, passed as a reference.",
  icon: <PhishingIcon />,
  illustration: UseSizeIllustration,
};
