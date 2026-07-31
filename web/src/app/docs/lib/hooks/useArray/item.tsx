import PhishingIcon from "@mui/icons-material/Phishing";

import { NavigationItemExt } from "~/types/global";

export const useArrayNavItem: NavigationItemExt = {
  segment: "useArray",
  title: "useArray",
  description:
    "The useArray hook is a generic wrapper around useState which allows the developer to make changes to an array state in a immutable manner.",
  icon: <PhishingIcon />,
};
