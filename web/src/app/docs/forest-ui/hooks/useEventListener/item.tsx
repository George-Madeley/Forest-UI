import PhishingIcon from "@mui/icons-material/Phishing";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseEventListenerIllustration from "./illustration";

export const useEventListenerNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useEventListener",
  title: "useEventListener",
  description:
    "A hook that allows a component to add an event listener to a specific DOM element and execute a callback function when the event occurs.",
  icon: <PhishingIcon />,
  illustration: UseEventListenerIllustration,
};
