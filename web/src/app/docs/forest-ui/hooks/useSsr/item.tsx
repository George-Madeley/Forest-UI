import DnsIcon from "@mui/icons-material/Dns";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import UseSsrIllustration from "./illustration";

export const useSsrNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/hooks/useSsr",
  title: "useSsr",
  description:
    "Tells a component whether it is rendering on the server or hydrating, so browser-only values wait for the client.",
  icon: <DnsIcon />,
  illustration: UseSsrIllustration,
};
