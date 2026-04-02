import PhishingIcon from "@mui/icons-material/Phishing";

import { NavigationItemExt } from "~/types/global";

export const usePostDebounceNavItem: NavigationItemExt = {
  segment: "usePostDebounce",
  title: "usePostDebounce",
  description:
    "A hook that allows a component to delay the execution of a callback function for a specified amount of time.",
  icon: <PhishingIcon />,
};
