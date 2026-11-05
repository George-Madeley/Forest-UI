import ThermostatIcon from "@mui/icons-material/Thermostat";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

export const iconStatusNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/IconStatus",
  title: "IconStatus",
  description:
    "IconStatus displays a responsive wrapper around an icon, heading, and caption to be used for status pages.",
  icon: <ThermostatIcon />,
};
