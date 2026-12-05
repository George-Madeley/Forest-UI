import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseUpdateEffectIllustration from "./illustration";

export const useUpdateEffectNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useUpdateEffect",
  title: "useUpdateEffect",
  description:
    "A hook that allows a component to run a callback function when a specific dependencies change.",
  icon: <PhishingIcon />,
  illustration: UseUpdateEffectIllustration,
};
