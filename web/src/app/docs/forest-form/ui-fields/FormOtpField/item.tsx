import PinIcon from "@mui/icons-material/Pin";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormOtpFieldIllustration from "./illustration";

export const formOtpFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/ui-fields/FormOtpField",
  title: "Form OTP Field",
  description:
    "Forest UI's OtpField bound to react-hook-form, its boxes named by the InfoLabel.",
  icon: <PinIcon />,
  illustration: FormOtpFieldIllustration,
};
