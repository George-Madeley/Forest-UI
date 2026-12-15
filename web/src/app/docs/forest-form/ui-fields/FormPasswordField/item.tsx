import PasswordIcon from "@mui/icons-material/Password";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import FormPasswordFieldIllustration from "./illustration";

export const formPasswordFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/ui-fields/FormPasswordField",
  title: "Form Password Field",
  description:
    "Forest UI's PasswordField bound to react-hook-form, with strength segments and a helper text.",
  icon: <PasswordIcon />,
  illustration: FormPasswordFieldIllustration,
};
