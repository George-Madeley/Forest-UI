import PhishingIcon from "@mui/icons-material/Phishing";

import { NavigationItemExt } from "~/types/global";

export const useToggleNavItem: NavigationItemExt = {
  segment: "useToggle",
  title: "useToggle",
  description:
    "A hook that allows a component to toggle a value between true and false.",
  icon: <PhishingIcon />,
};
