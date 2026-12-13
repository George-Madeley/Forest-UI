import RouterIcon from "@mui/icons-material/Router";
import type { Route } from "next";

import IpAddressFieldIllustration from "~/app/docs/forest-ui/fields/IpAddressField/illustration";
import { NavigationItemExt } from "~/types/global";

export const formIpAddressFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/ui-fields/FormIpAddressField",
  title: "Form IP Address Field",
  description:
    "Forest UI's IpAddressField bound to react-hook-form, with its address check as a validation rule.",
  icon: <RouterIcon />,
  illustration: IpAddressFieldIllustration,
};
