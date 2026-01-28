import PhishingIcon from "@mui/icons-material/Phishing";

import { NavigationItemExt } from "~/types/global";

export const useUpdateEffectNavItem: NavigationItemExt = {
  segment: "useUpdateEffect",
  title: "useUpdateEffect",
  description:
    "A hook that allows a component to run a callback function when a specific dependencies change.",
  icon: <PhishingIcon />,
};
