import CommitIcon from "@mui/icons-material/Commit";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import CommitsIllustration from "./illustration";

export const patternsCommitsNavItem: NavigationItemExt<Route> = {
  href: "/guides/patterns/commits",
  title: "Commits and releases",
  description:
    "Conventional Commits, commitlint and Husky, and how semantic-release turns commits into versions and a changelog.",
  icon: <CommitIcon />,
  illustration: CommitsIllustration,
};
