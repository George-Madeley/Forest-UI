import PhishingIcon from "@mui/icons-material/Phishing";

import { NavigationItemExt } from "~/types/global";

export const useOnMountNavItem: NavigationItemExt = {
  segment: "useOnMount",
  title: "useOnMount",
  description:
    "A hook that allows a component to run a callback function only on mount.",
  icon: <PhishingIcon />,
};
