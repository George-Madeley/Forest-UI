import PasswordIcon from "@mui/icons-material/Password";

import { NavigationItemExt } from "~/types/global";

export const passwordFieldNavItem: NavigationItemExt = {
  segment: "PasswordField",
  title: "PasswordField",
  description:
    "An extension to the MUI TextField providing the ability to toggle password visibility and show strength",
  icon: <PasswordIcon />,
};
