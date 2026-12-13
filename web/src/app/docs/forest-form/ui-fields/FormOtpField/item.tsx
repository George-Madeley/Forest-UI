import PinIcon from "@mui/icons-material/Pin";
import type { Route } from "next";

import OtpFieldIllustration from "~/app/docs/forest-ui/fields/OtpField/illustration";
import { NavigationItemExt } from "~/types/global";

export const formOtpFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/ui-fields/FormOtpField",
  title: "Form OTP Field",
  description:
    "Forest UI's OtpField bound to react-hook-form, its boxes named by the InfoLabel.",
  icon: <PinIcon />,
  illustration: OtpFieldIllustration,
};
