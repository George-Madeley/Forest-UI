import { NavigationItemExt } from "~/types/global";
import PhishingIcon from "@mui/icons-material/Phishing";

export const useStateValidationNavItem: NavigationItemExt = {
  segment: "useStateValidation",
  title: "useStateValidation",
  description:
    "A hook tht allows a component to keep track of a state value and validate the state value on each change.",
  icon: <PhishingIcon />,
};
