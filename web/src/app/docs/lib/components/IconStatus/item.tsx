import ThermostatIcon from "@mui/icons-material/Thermostat";

import { NavigationItemExt } from "~/types/global";

export const iconStatusNavItem: NavigationItemExt = {
  segment: "IconStatus",
  title: "IconStatus",
  description:
    "IconStatus displays a responsive wrapper around an icon, heading, and caption to be used for status pages.",
  icon: <ThermostatIcon />,
};
