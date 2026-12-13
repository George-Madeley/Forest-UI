import SettingsEthernetIcon from "@mui/icons-material/SettingsEthernet";
import type { Route } from "next";

import MacAddressFieldIllustration from "~/app/docs/forest-ui/fields/MacAddressField/illustration";
import { NavigationItemExt } from "~/types/global";

export const formMacAddressFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/ui-fields/FormMacAddressField",
  title: "Form MAC Address Field",
  description:
    "Forest UI's MacAddressField bound to react-hook-form, with its address check as a validation rule.",
  icon: <SettingsEthernetIcon />,
  illustration: MacAddressFieldIllustration,
};
