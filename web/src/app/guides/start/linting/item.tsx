import RuleIcon from "@mui/icons-material/Rule";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import LintingIllustration from "./illustration";

export const startLintingNavItem: NavigationItemExt<Route> = {
  href: "/guides/start/linting",
  title: "Lint and format",
  description:
    "Add ESLint, Prettier and Knip with the shared @forest/config presets.",
  icon: <RuleIcon />,
  illustration: LintingIllustration,
};
