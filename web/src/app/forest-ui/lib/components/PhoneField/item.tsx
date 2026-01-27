import { NavigationItemExt } from "~/types/global";
import PhoneIcon from "@mui/icons-material/Phone";

export const phoneFieldNavItem: NavigationItemExt = {
  segment: "PhoneField",
  title: "PhoneField",
  description:
    "An extension to the MUI TextField providing phone number formatting and area code selection",
  icon: <PhoneIcon />,
};
