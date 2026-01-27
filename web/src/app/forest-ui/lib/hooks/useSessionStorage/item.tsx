import { NavigationItemExt } from "~/types/global";
import PhishingIcon from "@mui/icons-material/Phishing";

export const useSessionStorageNavItem: NavigationItemExt = {
  segment: "useSessionStorage",
  title: "useSessionStorage",
  description:
    "A hook that keeps a serializable state value in sync with session storage.",
  icon: <PhishingIcon />,
};
