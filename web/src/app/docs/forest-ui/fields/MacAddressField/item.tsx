import SettingsEthernetIcon from "@mui/icons-material/SettingsEthernet";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import MacAddressFieldIllustration from "./illustration";

export const macAddressFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/fields/MacAddressField",
  title: "MAC Address Field",
  description:
    "A TextField for a MAC address that formats it as the user types, with built-in validation",
  icon: <SettingsEthernetIcon />,
  illustration: MacAddressFieldIllustration,
};
