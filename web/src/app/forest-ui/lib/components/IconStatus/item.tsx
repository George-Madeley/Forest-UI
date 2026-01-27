import { NavigationItemExt } from "~/types/global";
import ThermostatIcon from "@mui/icons-material/Thermostat";

export const iconStatusNavItem: NavigationItemExt = {
  segment: "IconStatus",
  title: "IconStatus",
  description:
    "IconStatus displays a responsive wrapper around an icon, heading, and caption to be used for status pages.",
  icon: <ThermostatIcon />,
};
