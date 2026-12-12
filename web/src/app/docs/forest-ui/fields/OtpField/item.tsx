import PinIcon from "@mui/icons-material/Pin";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import OtpFieldIllustration from "./illustration";

export const otpFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/fields/OtpField",
  title: "OTP Field",
  description:
    "A one-time-code input of single-character boxes, with paste, autofill and keyboard navigation",
  icon: <PinIcon />,
  illustration: OtpFieldIllustration,
};
