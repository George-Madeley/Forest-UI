import PhoneIcon from "@mui/icons-material/Phone";

import { NavigationItemExt } from "~/types/global";

export const phoneFieldNavItem: NavigationItemExt = {
  segment: "PhoneField",
  title: "PhoneField",
  description:
    "An extension to the MUI TextField providing phone number formatting and area code selection",
  icon: <PhoneIcon />,
};
