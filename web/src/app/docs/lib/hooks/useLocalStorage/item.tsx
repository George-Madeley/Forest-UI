import PhishingIcon from "@mui/icons-material/Phishing";

import { NavigationItemExt } from "~/types/global";

export const useLocalStorageNavItem: NavigationItemExt = {
  segment: "useLocalStorage",
  title: "useLocalStorage",
  description:
    "A hook that keeps a serializable state value in sync with local storage.",
  icon: <PhishingIcon />,
};
