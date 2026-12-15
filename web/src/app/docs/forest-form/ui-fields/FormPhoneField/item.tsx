import PhoneIcon from "@mui/icons-material/Phone";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormPhoneFieldIllustration from "./illustration";

export const formPhoneFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/ui-fields/FormPhoneField",
  title: "Form Phone Field",
  description:
    "Forest UI's PhoneField bound to react-hook-form, holding the number in E.164 format.",
  icon: <PhoneIcon />,
  illustration: FormPhoneFieldIllustration,
};
