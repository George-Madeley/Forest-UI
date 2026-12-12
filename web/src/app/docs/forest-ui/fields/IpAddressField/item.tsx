import RouterIcon from "@mui/icons-material/Router";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import IpAddressFieldIllustration from "./illustration";

export const ipAddressFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/fields/IpAddressField",
  title: "IP Address Field",
  description:
    "A TextField for an IPv4 or IPv6 address or CIDR block, with auto-formatting and built-in validation",
  icon: <RouterIcon />,
  illustration: IpAddressFieldIllustration,
};
