import { NavigationItemExt } from "~/types/global";
import PhishingIcon from "@mui/icons-material/Phishing";

export const useTimeoutNavItem: NavigationItemExt = {
  segment: "useTimeout",
  title: "useTimeout",
  description: "A hook that allows a component to set and clear a timeout.",
  icon: <PhishingIcon />,
};
