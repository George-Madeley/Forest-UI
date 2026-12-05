import PhoneIcon from "@mui/icons-material/Phone";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import PhoneFieldIllustration from "./illustration";

export const phoneFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/components/PhoneField",
  title: "PhoneField",
  description:
    "An extension to the MUI TextField providing phone number formatting and area code selection",
  icon: <PhoneIcon />,
  illustration: PhoneFieldIllustration,
};
