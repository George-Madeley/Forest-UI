import SettingsEthernetIcon from "@mui/icons-material/SettingsEthernet";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormMacAddressFieldIllustration from "./illustration";

export const formMacAddressFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/ui-fields/FormMacAddressField",
  title: "Form MAC Address Field",
  description:
    "Forest UI's MacAddressField bound to react-hook-form, with its address check as a validation rule.",
  icon: <SettingsEthernetIcon />,
  illustration: FormMacAddressFieldIllustration,
};
