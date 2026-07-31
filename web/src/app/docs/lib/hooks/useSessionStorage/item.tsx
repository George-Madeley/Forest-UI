import PhishingIcon from "@mui/icons-material/Phishing";

import { NavigationItemExt } from "~/types/global";

export const useSessionStorageNavItem: NavigationItemExt = {
  segment: "useSessionStorage",
  title: "useSessionStorage",
  description:
    "A hook that keeps a serializable state value in sync with session storage.",
  icon: <PhishingIcon />,
};
