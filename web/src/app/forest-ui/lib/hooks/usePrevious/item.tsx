import { NavigationItemExt } from "~/types/global";
import PhishingIcon from "@mui/icons-material/Phishing";

export const usePreviousNavItem: NavigationItemExt = {
  segment: "usePrevious",
  title: "usePrevious",
  description:
    "A hook that allows a component to keep track of the previous value of a variable.",
  icon: <PhishingIcon />,
};
