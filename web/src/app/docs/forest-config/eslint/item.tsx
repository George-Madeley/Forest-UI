import RuleIcon from "@mui/icons-material/Rule";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import EslintIllustration from "./illustration";

export const configEslintNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-config/eslint",
  title: "ESLint",
  description:
    "The shared ESLint flat config, with bans on barrel and deprecated imports.",
  icon: <RuleIcon />,
  illustration: EslintIllustration,
};
