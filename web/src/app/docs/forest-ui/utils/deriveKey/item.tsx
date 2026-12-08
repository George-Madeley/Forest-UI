import KeyIcon from "@mui/icons-material/Key";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import DeriveKeyIllustration from "./illustration";

export const deriveKeyNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/deriveKey",
  title: "Derive Key",
  description:
    "Derives a key from a password with PBKDF2 in a web worker, also on pages served over plain HTTP.",
  icon: <KeyIcon />,
  illustration: DeriveKeyIllustration,
};
