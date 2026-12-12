import PasswordIcon from "@mui/icons-material/Password";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import PasswordFieldIllustration from "./illustration";

export const passwordFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/fields/PasswordField",
  title: "Password Field",
  description:
    "An extension to the MUI TextField providing the ability to toggle password visibility and show strength",
  icon: <PasswordIcon />,
  illustration: PasswordFieldIllustration,
};
