import PhishingIcon from "@mui/icons-material/Phishing";

import { NavigationItemExt } from "~/types/global";

export const useStateWithHistoryNavItem: NavigationItemExt = {
  segment: "useStateWithHistory",
  title: "useStateWithHistory",
  description:
    "A hook that allows a component to keep track of a state's history.",
  icon: <PhishingIcon />,
};
