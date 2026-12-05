import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseArrayIllustration from "./illustration";

export const useArrayNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useArray",
  title: "useArray",
  description:
    "The useArray hook is a generic wrapper around useState which allows the developer to make changes to an array state in a immutable manner.",
  icon: <PhishingIcon />,
  illustration: UseArrayIllustration,
};
