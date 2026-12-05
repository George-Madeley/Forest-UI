import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseToggleIllustration from "./illustration";

export const useToggleNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useToggle",
  title: "useToggle",
  description:
    "A hook that allows a component to toggle a value between true and false.",
  icon: <PhishingIcon />,
  illustration: UseToggleIllustration,
};
