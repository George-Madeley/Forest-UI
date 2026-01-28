import PhishingIcon from "@mui/icons-material/Phishing";

import { NavigationItemExt } from "~/types/global";

export const useDebounceNavItem: NavigationItemExt = {
  segment: "useDebounce",
  title: "useDebounce",
  description:
    "A hook that allows a component to delay the execution of a callback function for a specified amount of time.",
  icon: <PhishingIcon />,
};
