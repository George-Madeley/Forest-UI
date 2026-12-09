import SyncIcon from "@mui/icons-material/Sync";
import type { Route } from "next";

import { NavigationItemExt } from "~/types/global";

import RetryStreamIllustration from "./illustration";

export const retryStreamNavItem: NavigationItemExt<Route> = {
  href: "/docs/forest-ui/utils/retryStream",
  title: "Retry Stream",
  description:
    "Reads an async iterable until it ends or is aborted, opening it again after it fails.",
  icon: <SyncIcon />,
  illustration: RetryStreamIllustration,
};
