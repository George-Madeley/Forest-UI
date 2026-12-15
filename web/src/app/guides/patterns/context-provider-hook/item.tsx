import DeviceHubIcon from "@mui/icons-material/DeviceHub";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import ContextProviderHookIllustration from "./illustration";

export const patternsContextProviderHookNavItem: NavigationItemExt<Route> = {
  href: "/guides/patterns/context-provider-hook",
  title: "Context, provider and hook",
  description:
    "Share state through React context with a provider and a hook, and why Forest UI apps use it rather than Redux.",
  icon: <DeviceHubIcon />,
  illustration: ContextProviderHookIllustration,
};
