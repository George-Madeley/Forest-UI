import PhishingIcon from "@mui/icons-material/Phishing";

import { NavigationItemExt } from "~/types/global";

export const useWindowSizeNavItem: NavigationItemExt = {
  segment: "useWindowSize",
  title: "useWindowSize",
  description:
    "a hook that allows a component to keep track of the current size of the browser window.",
  icon: <PhishingIcon />,
};
