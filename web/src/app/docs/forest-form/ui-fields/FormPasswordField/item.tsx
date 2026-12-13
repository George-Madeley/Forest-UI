import PasswordIcon from "@mui/icons-material/Password";
import type { Route } from "next";

import PasswordFieldIllustration from "~/app/docs/forest-ui/fields/PasswordField/illustration";
import { NavigationItemExt } from "~/types/global";

export const formPasswordFieldNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-form/ui-fields/FormPasswordField",
  title: "Form Password Field",
  description:
    "Forest UI's PasswordField bound to react-hook-form, with strength segments and a helper text.",
  icon: <PasswordIcon />,
  illustration: PasswordFieldIllustration,
};
